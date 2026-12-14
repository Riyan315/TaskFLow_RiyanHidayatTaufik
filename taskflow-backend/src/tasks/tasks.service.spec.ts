import { Test, TestingModule } from '@nestjs/testing';
import { TasksService } from './tasks.service.js';
import { PrismaService } from '../prisma/prisma.service.js';

describe('TasksService', () => {
  let service: TasksService;
  const prisma = {
    task: {
      findFirst: vi.fn(),
      create: vi.fn(),
      findMany: vi.fn(),
      findUnique: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
    },
  };

  beforeEach(async () => {
    vi.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TasksService,
        { provide: PrismaService, useValue: prisma },
      ],
    }).compile();

    service = module.get<TasksService>(TasksService);
  });

  it('checks duplicate titles within the authenticated owner and saves that owner', async () => {
    prisma.task.findFirst.mockResolvedValue(null);
    prisma.task.create.mockResolvedValue({
      id: 1,
      title: 'Essay',
      subject: 'Web',
      deadline: new Date('2026-12-20T00:00:00.000Z'),
      priority: 'Sedang',
      completed: false,
    });

    await service.create(
      {
        title: 'Essay',
        subject: 'Web',
        deadline: '2026-12-20',
        priority: 'Sedang',
      },
      42,
    );

    expect(prisma.task.findFirst).toHaveBeenCalledWith({
      where: {
        userId: 42,
        title: { equals: 'Essay', mode: 'insensitive' },
      },
    });
    expect(prisma.task.create).toHaveBeenCalledWith(
      expect.objectContaining({ data: expect.objectContaining({ userId: 42 }) }),
    );
  });
});
