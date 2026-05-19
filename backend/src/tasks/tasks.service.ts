import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Task } from '@prisma/client';

@Injectable()
export class TasksService {
  constructor(private prisma: PrismaService) {}

  async create(title: string): Promise<Task> {
    return this.prisma.task.create({
      data: { title },
    });
  }

  async findAll(filter?: 'all' | 'active' | 'completed'): Promise<Task[]> {
    const where: any = {};
    
    if (filter === 'active') {
      where.isCompleted = false;
    } else if (filter === 'completed') {
      where.isCompleted = true;
    }

    return this.prisma.task.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number): Promise<Task> {
    const task = await this.prisma.task.findUnique({
      where: { id },
    });
    if (!task) throw new NotFoundException(`Task with ID ${id} not found`);
    return task;
  }

  async update(id: number, updateData: { title?: string; isCompleted?: boolean }): Promise<Task> {
    await this.findOne(id);
    return this.prisma.task.update({
      where: { id },
      data: updateData,
    });
  }

  async remove(id: number): Promise<void> {
    await this.findOne(id);
    await this.prisma.task.delete({
      where: { id },
    });
  }
}