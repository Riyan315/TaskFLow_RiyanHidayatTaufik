
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';

import { TasksService } from './tasks.service.js';
import { CreateTaskDto } from './dto/create-task.dto.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth/jwt-auth.guard.js';
import { Req } from '@nestjs/common';
import type { Request } from 'express';

type AuthenticatedRequest = Request & {
  user: {
    sub: number;
    email: string;
  };
};

@UseGuards(JwtAuthGuard)
@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

@Post()
create(
  @Body() createTaskDto: CreateTaskDto,
  @Req() req: AuthenticatedRequest,
) {
  return this.tasksService.create(createTaskDto, req.user.sub);
}

@Get()
findAll(@Req() req: AuthenticatedRequest) {
  return this.tasksService.findAll(req.user.sub);
}

  @Get(':id')
findOne(
  @Param('id', ParseIntPipe) id: number,
  @Req() req: AuthenticatedRequest,
) {
  return this.tasksService.findOne(id, req.user.sub);
}

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTaskDto: UpdateTaskDto,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.tasksService.update(id, updateTaskDto, req.user.sub);
  }

  @Delete(':id')
  remove(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.tasksService.remove(id, req.user.sub);
  }
}
