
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
      id: task.id,
      title: task.title,
      subject: task.subject,
      deadline: task.deadline.toISOString(),
      priority: task.priority as Task['priority'],
      completed: task.completed,
    };
  }

  async create(
  createTaskDto: CreateTaskDto,
  userId: number,
  ): Promise<Task> {
    const existingTask = await this.prisma.task.findFirst({
      where: {
        userId,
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
    title: createTaskDto.title,
    subject: createTaskDto.subject,
    deadline: new Date(createTaskDto.deadline),
    priority: createTaskDto.priority,
    completed: false,
    userId,
  },
});

    return this.toTask(newTask);
  }

  async findAll(userId: number): Promise<Task[]> {
  const tasks = await this.prisma.task.findMany({
    where: {
      userId: userId,
    },
  });

  return tasks.map((task: TaskRecord) => this.toTask(task));
}

  async findOne(id: number, userId: number): Promise<Task> {
    const task = await this.prisma.task.findUnique({
      where: { id, userId },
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
    userId: number,
  ): Promise<Task> {
    await this.findOne(id, userId);

    const updatedTask = await this.prisma.task.update({
      where: { id, userId },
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

  async remove(id: number, userId: number): Promise<{ message: string }> {
    const task = await this.findOne(id, userId);

    await this.prisma.task.delete({
      where: { id, userId },
    });

    return {
      message: `Tugas "${task.title}" berhasil dihapus`,
    };
  }
}
