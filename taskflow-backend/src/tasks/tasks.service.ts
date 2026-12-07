
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';
import { Task } from './entities/task.entity.js';
import { PrismaService } from '../prisma/prisma.service.js';

type TaskRecord = {
  id: number;
  title: string;
  subject: string;
  deadline: Date;
  priority: string;
  completed: boolean;
};

@Injectable()
export class TasksService {
  constructor(private readonly prisma: PrismaService) {}

  private toTask(task: TaskRecord): Task {
    return {
      ...task,
      deadline: task.deadline.toISOString(),
      priority: task.priority as Task['priority'],
    };
  }

  async create(createTaskDto: CreateTaskDto): Promise<Task> {
    const existingTask = await this.prisma.task.findFirst({
      where: {
        title: {
          equals: createTaskDto.title,
          mode: 'insensitive',
        },
      },
    });

    if (existingTask) {
      throw new ConflictException(
        'Tugas dengan judul tersebut sudah ada',
      );
    }

    const newTask = await this.prisma.task.create({
      data: {
        ...createTaskDto,
        deadline: new Date(createTaskDto.deadline),
        completed: false,
      },
    });

    return this.toTask(newTask);
  }

  async findAll(): Promise<Task[]> {
    const tasks = await this.prisma.task.findMany();

    return tasks.map((task: TaskRecord) => this.toTask(task));
  }

  async findOne(id: number): Promise<Task> {
    const task = await this.prisma.task.findUnique({
      where: { id },
    });

    if (!task) {
      throw new NotFoundException(
        `Tugas dengan ID ${id} tidak ditemukan`,
      );
    }

    return this.toTask(task);
  }

  async update(
    id: number,
    updateTaskDto: UpdateTaskDto,
  ): Promise<Task> {
    await this.findOne(id);

    const updatedTask = await this.prisma.task.update({
      where: { id },
      data: {
        title: updateTaskDto.title,
        subject: updateTaskDto.subject,
        deadline: updateTaskDto.deadline
          ? new Date(updateTaskDto.deadline)
          : undefined,
        priority: updateTaskDto.priority,
        completed: updateTaskDto.completed,
      },
    });

    return this.toTask(updatedTask);
  }

  async remove(id: number): Promise<{ message: string }> {
    const task = await this.findOne(id);

    await this.prisma.task.delete({
      where: { id },
    });

    return {
      message: `Tugas "${task.title}" berhasil dihapus`,
    };
  }
}
