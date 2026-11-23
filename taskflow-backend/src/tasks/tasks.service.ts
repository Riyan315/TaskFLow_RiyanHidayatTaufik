
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';
import { Task } from './entities/task.entity.js';

@Injectable()
export class TasksService {
  private tasks: Task[] = [];
  private nextId = 1;

  create(createTaskDto: CreateTaskDto): Task {
    const existingTask = this.tasks.find(
      (task) => task.title.toLowerCase() === createTaskDto.title.toLowerCase(),
    );

    if (existingTask) {
      throw new ConflictException('Tugas dengan judul tersebut sudah ada');
    }

    const newTask: Task = {
      id: this.nextId++,
      ...createTaskDto,
      completed: false,
    };

    this.tasks.push(newTask);

    return newTask;
  }

  findAll(): Task[] {
    return this.tasks;
  }

  findOne(id: number): Task {
    const task = this.tasks.find((task) => task.id === id);

    if (!task) {
      throw new NotFoundException(`Tugas dengan ID ${id} tidak ditemukan`);
    }

    return task;
  }

  update(id: number, updateTaskDto: UpdateTaskDto): Task {
    const task = this.findOne(id);

    Object.assign(task, updateTaskDto);

    return task;
  }

  remove(id: number): { message: string } {
    const task = this.findOne(id);

    this.tasks = this.tasks.filter((item) => item.id !== id);

    return {
      message: `Tugas "${task.title}" berhasil dihapus`,
    };
  }
}
