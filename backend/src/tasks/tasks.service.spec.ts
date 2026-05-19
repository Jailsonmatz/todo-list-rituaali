import { Test, TestingModule } from '@nestjs/testing';
import { TasksService } from './tasks.service';
import { PrismaService } from '../prisma/prisma.service';

describe('TasksService', () => {
  let service: TasksService;
  let prisma: PrismaService;

  const mockPrisma = {
    task: {
      create: jest.fn().mockImplementation(({ data }) =>
        Promise.resolve({ id: 1, ...data, isCompleted: false, createdAt: new Date() }),
      ),
      findMany: jest.fn().mockResolvedValue([]),
      findUnique: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TasksService,
        {
          provide: PrismaService,
          useValue: mockPrisma,
        },
      ],
    }).compile();

    service = module.get<TasksService>(TasksService);
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a task', async () => {
    const title = 'Test Task';
    const task = await service.create(title);
    expect(task).toHaveProperty('title', title);
    expect(mockPrisma.task.create).toHaveBeenCalled();
  });

  it('should find all tasks', async () => {
    const tasks = await service.findAll();
    expect(tasks).toEqual([]);
    expect(mockPrisma.task.findMany).toHaveBeenCalled();
  });
});