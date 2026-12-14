import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

describe('AuthService', () => {
  let service: AuthService;
  const prisma = {
    user: {
      findUnique: vi.fn(),
      create: vi.fn(),
    },
  };
  const jwtService = { signAsync: vi.fn() };

  beforeEach(async () => {
    vi.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: PrismaService, useValue: prisma },
        { provide: JwtService, useValue: jwtService },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  it('returns a JWT after checking the stored password hash', async () => {
    const password = 'safe-pass-123';
    const passwordHash = await bcrypt.hash(password, 4);
    prisma.user.findUnique.mockResolvedValue({
      id: 7,
      email: 'student@example.com',
      password: passwordHash,
    });
    jwtService.signAsync.mockResolvedValue('signed-access-token');

    await expect(
      service.login('student@example.com', password),
    ).resolves.toEqual({
      message: 'Login berhasil',
      accessToken: 'signed-access-token',
    });
    expect(jwtService.signAsync).toHaveBeenCalledWith({
      sub: 7,
      email: 'student@example.com',
    });
  });
});
