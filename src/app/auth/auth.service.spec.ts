import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { JwtService } from '@nestjs/jwt';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { Admin } from './entities/admin.entity';
import { MasterAdmin } from './entities/master-admin.entity';
import { User } from './entities/user.entity';
import { Domain } from './entities/domain.entity';

// Mock bcrypt
jest.mock('bcrypt');
const mockedBcrypt = bcrypt as jest.Mocked<typeof bcrypt>;

describe('AuthService', () => {
  let service: AuthService;
  let jwtService: JwtService;
  let adminRepository: Repository<Admin>;
  let masterAdminRepository: Repository<MasterAdmin>;
  let userRepository: Repository<User>;
  let domainRepository: Repository<Domain>;

  const mockAdmin = {
    id: 1,
    email: 'admin@test.com',
    password: 'hashedPassword',
    company: 'Test Company',
    address: 'Test Address',
    isEnabled: true,
  };

  const mockMasterAdmin = {
    id: 1,
    email: 'master@test.com',
    password: 'hashedPassword',
    isEnabled: true,
  };

  const mockUser = {
    id: 1,
    email: 'user@test.com',
    password: 'hashedPassword',
    name: 'Test User',
    adminId: 1,
    isEnabled: true,
  };

  const mockJwtService = {
    sign: jest.fn().mockReturnValue('mock-jwt-token'),
  };

  const mockAdminRepository = {
    findOne: jest.fn(),
  };

  const mockMasterAdminRepository = {
    findOne: jest.fn(),
  };

  const mockUserRepository = {
    findOne: jest.fn(),
    createQueryBuilder: jest.fn().mockReturnValue({
      where: jest.fn().mockReturnThis(),
      getOne: jest.fn(),
    }),
  };

  const mockDomainRepository = {
    findOne: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: JwtService,
          useValue: mockJwtService,
        },
        {
          provide: getRepositoryToken(Admin),
          useValue: mockAdminRepository,
        },
        {
          provide: getRepositoryToken(MasterAdmin),
          useValue: mockMasterAdminRepository,
        },
        {
          provide: getRepositoryToken(User),
          useValue: mockUserRepository,
        },
        {
          provide: getRepositoryToken(Domain),
          useValue: mockDomainRepository,
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    jwtService = module.get<JwtService>(JwtService);
    adminRepository = module.get<Repository<Admin>>(getRepositoryToken(Admin));
    masterAdminRepository = module.get<Repository<MasterAdmin>>(
      getRepositoryToken(MasterAdmin),
    );
    userRepository = module.get<Repository<User>>(getRepositoryToken(User));
    domainRepository = module.get<Repository<Domain>>(
      getRepositoryToken(Domain),
    );
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('adminLogin', () => {
    it('should successfully login admin with valid credentials', async () => {
      mockAdminRepository.findOne.mockResolvedValue(mockAdmin);
      mockedBcrypt.compare.mockResolvedValue(true as never);

      const result = await service.adminLogin({
        email: 'admin@test.com',
        password: 'password',
      });

      expect(result).toEqual({
        access_token: 'mock-jwt-token',
        user: {
          id: mockAdmin.id,
          email: mockAdmin.email,
          type: 'admin',
        },
      });
      expect(mockJwtService.sign).toHaveBeenCalledWith({
        sub: mockAdmin.id,
        email: mockAdmin.email,
        type: 'admin' as const,
      });
    });

    it('should throw UnauthorizedException when admin does not exist', async () => {
      mockAdminRepository.findOne.mockResolvedValue(null);

      await expect(
        service.adminLogin({
          email: 'nonexistent@test.com',
          password: 'password',
        }),
      ).rejects.toThrow(
        new UnauthorizedException('Email address does not exist'),
      );
    });

    it('should throw UnauthorizedException when password is incorrect', async () => {
      mockAdminRepository.findOne.mockResolvedValue(mockAdmin);
      mockedBcrypt.compare.mockResolvedValue(false as never);

      await expect(
        service.adminLogin({
          email: 'admin@test.com',
          password: 'wrongpassword',
        }),
      ).rejects.toThrow(new UnauthorizedException('Password is incorrect'));
    });

    it('should successfully login admin even if disabled (no check in adminLogin)', async () => {
      const disabledAdmin = { ...mockAdmin, isEnabled: false };
      mockAdminRepository.findOne.mockResolvedValue(disabledAdmin);
      mockedBcrypt.compare.mockResolvedValue(true as never);

      const result = await service.adminLogin({
        email: 'admin@test.com',
        password: 'password',
      });

      expect(result).toEqual({
        access_token: 'mock-jwt-token',
        user: {
          id: disabledAdmin.id,
          email: disabledAdmin.email,
          type: 'admin',
        },
      });
    });
  });

  describe('masterAdminLogin', () => {
    it('should successfully login master admin with valid credentials', async () => {
      mockMasterAdminRepository.findOne.mockResolvedValue(mockMasterAdmin);
      mockedBcrypt.compare.mockResolvedValue(true as never);

      const result = await service.masterAdminLogin({
        email: 'master@test.com',
        password: 'password',
      });

      expect(result).toEqual({
        access_token: 'mock-jwt-token',
        user: {
          id: mockMasterAdmin.id,
          email: mockMasterAdmin.email,
          type: 'master_admin',
        },
      });
      expect(mockJwtService.sign).toHaveBeenCalledWith({
        sub: mockMasterAdmin.id,
        email: mockMasterAdmin.email,
        type: 'master_admin' as const,
      });
    });

    it('should throw UnauthorizedException when master admin does not exist', async () => {
      mockMasterAdminRepository.findOne.mockResolvedValue(null);

      await expect(
        service.masterAdminLogin({
          email: 'nonexistent@test.com',
          password: 'password',
        }),
      ).rejects.toThrow(
        new UnauthorizedException('Email address does not exist'),
      );
    });

    it('should throw UnauthorizedException when password is incorrect', async () => {
      mockMasterAdminRepository.findOne.mockResolvedValue(mockMasterAdmin);
      mockedBcrypt.compare.mockResolvedValue(false as never);

      await expect(
        service.masterAdminLogin({
          email: 'master@test.com',
          password: 'wrongpassword',
        }),
      ).rejects.toThrow(new UnauthorizedException('Password is incorrect'));
    });

    it('should throw UnauthorizedException when master admin is disabled', async () => {
      const disabledMasterAdmin = { ...mockMasterAdmin, isEnabled: false };
      mockMasterAdminRepository.findOne.mockResolvedValue(disabledMasterAdmin);
      mockedBcrypt.compare.mockResolvedValue(true as never);

      await expect(
        service.masterAdminLogin({
          email: 'master@test.com',
          password: 'password',
        }),
      ).rejects.toThrow(new UnauthorizedException('Account is disabled'));
    });
  });

  describe('userLogin', () => {
    it('should successfully login user with valid credentials', async () => {
      const mockQueryBuilder = {
        where: jest.fn().mockReturnThis(),
        getOne: jest.fn().mockResolvedValue(mockUser),
      };
      mockUserRepository.createQueryBuilder.mockReturnValue(mockQueryBuilder);
      mockedBcrypt.compare.mockResolvedValue(true as never);

      const result = await service.userLogin({
        email: 'user@test.com',
        password: 'password',
      });

      expect(result).toEqual({
        access_token: 'mock-jwt-token',
        user: {
          id: mockUser.id,
          email: mockUser.email,
          type: 'user',
          adminId: mockUser.adminId,
        },
      });
      expect(mockJwtService.sign).toHaveBeenCalledWith({
        sub: mockUser.id,
        email: mockUser.email,
        type: 'user' as const,
        adminId: mockUser.adminId,
      });
    });

    it('should throw UnauthorizedException when user does not exist', async () => {
      const mockQueryBuilder = {
        where: jest.fn().mockReturnThis(),
        getOne: jest.fn().mockResolvedValue(null),
      };
      mockUserRepository.createQueryBuilder.mockReturnValue(mockQueryBuilder);

      await expect(
        service.userLogin({
          email: 'nonexistent@test.com',
          password: 'password',
        }),
      ).rejects.toThrow(
        new UnauthorizedException('Email or password is incorrect'),
      );
    });

    it('should throw UnauthorizedException when password is incorrect', async () => {
      const mockQueryBuilder = {
        where: jest.fn().mockReturnThis(),
        getOne: jest.fn().mockResolvedValue(mockUser),
      };
      mockUserRepository.createQueryBuilder.mockReturnValue(mockQueryBuilder);
      mockedBcrypt.compare.mockResolvedValue(false as never);

      await expect(
        service.userLogin({
          email: 'user@test.com',
          password: 'wrongpassword',
        }),
      ).rejects.toThrow(
        new UnauthorizedException('Email or password is incorrect'),
      );
    });

    it('should successfully login user even if disabled (no check in userLogin)', async () => {
      const disabledUser = { ...mockUser, isEnabled: false };
      const mockQueryBuilder = {
        where: jest.fn().mockReturnThis(),
        getOne: jest.fn().mockResolvedValue(disabledUser),
      };
      mockUserRepository.createQueryBuilder.mockReturnValue(mockQueryBuilder);
      mockedBcrypt.compare.mockResolvedValue(true as never);

      const result = await service.userLogin({
        email: 'user@test.com',
        password: 'password',
      });

      expect(result).toEqual({
        access_token: 'mock-jwt-token',
        user: {
          id: disabledUser.id,
          email: disabledUser.email,
          type: 'user',
          adminId: disabledUser.adminId,
        },
      });
    });
  });

  describe('validateUser', () => {
    it('should validate admin user successfully', async () => {
      const payload = {
        sub: 1,
        email: 'admin@test.com',
        type: 'admin' as const,
      };
      mockAdminRepository.findOne.mockResolvedValue(mockAdmin);

      const result = await service.validateUser(payload);

      expect(result).toEqual(mockAdmin);
      expect(mockAdminRepository.findOne).toHaveBeenCalledWith({
        where: { id: 1, email: 'admin@test.com' },
      });
    });

    it('should validate master admin user successfully', async () => {
      const payload = {
        sub: 1,
        email: 'master@test.com',
        type: 'master_admin' as const,
      };
      mockMasterAdminRepository.findOne.mockResolvedValue(mockMasterAdmin);

      const result = await service.validateUser(payload);

      expect(result).toEqual(mockMasterAdmin);
      expect(mockMasterAdminRepository.findOne).toHaveBeenCalledWith({
        where: { id: 1, email: 'master@test.com' },
      });
    });

    it('should validate regular user successfully', async () => {
      const payload = { sub: 1, email: 'user@test.com', type: 'user' as const };
      mockUserRepository.findOne.mockResolvedValue(mockUser);

      const result = await service.validateUser(payload);

      expect(result).toEqual(mockUser);
      expect(mockUserRepository.findOne).toHaveBeenCalledWith({
        where: { id: 1, email: 'user@test.com' },
      });
    });

    it('should return null when user not found', async () => {
      const payload = {
        sub: 999,
        email: 'nonexistent@test.com',
        type: 'admin' as const,
      };
      mockAdminRepository.findOne.mockResolvedValue(null);

      const result = await service.validateUser(payload);

      expect(result).toBeNull();
    });

    it('should return null when user is disabled', async () => {
      const payload = {
        sub: 1,
        email: 'admin@test.com',
        type: 'admin' as const,
      };
      const disabledAdmin = { ...mockAdmin, isEnabled: false };
      mockAdminRepository.findOne.mockResolvedValue(disabledAdmin);

      const result = await service.validateUser(payload);

      expect(result).toBeNull();
    });
  });

  describe('logout methods', () => {
    it('should return success message for user logout', async () => {
      const result = await service.logout(mockUser);
      expect(result).toEqual({ message: 'Logged out successfully' });
    });

    it('should return success message for admin logout', async () => {
      const result = await service.adminLogout();
      expect(result).toEqual({ message: 'Logged out successfully' });
    });

    it('should return success message for master admin logout', async () => {
      const result = await service.masterAdminLogout();
      expect(result).toEqual({ message: 'Logged out successfully' });
    });
  });
});
