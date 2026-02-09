import { Test, TestingModule } from '@nestjs/testing';
import { UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtStrategy } from './jwt.strategy';
import { AuthService } from '../auth.service';

describe('JwtStrategy', () => {
  let strategy: JwtStrategy;
  let authService: AuthService;

  const mockAuthService = {
    validateUser: jest.fn(),
  };

  const mockConfigService = {
    get: jest.fn().mockReturnValue('test-jwt-secret'),
  };

  const mockAdmin = {
    id: 1,
    email: 'admin@test.com',
    company: 'Test Company',
    address: 'Test Address',
    isEnabled: true,
  };

  const mockMasterAdmin = {
    id: 1,
    email: 'master@test.com',
    isEnabled: true,
  };

  const mockUser = {
    id: 1,
    email: 'user@test.com',
    name: 'Test User',
    adminId: 1,
    isEnabled: true,
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        JwtStrategy,
        {
          provide: AuthService,
          useValue: mockAuthService,
        },
        {
          provide: ConfigService,
          useValue: mockConfigService,
        },
      ],
    }).compile();

    strategy = module.get<JwtStrategy>(JwtStrategy);
    authService = module.get<AuthService>(AuthService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('validate', () => {
    it('should validate admin payload successfully', async () => {
      const payload = {
        sub: 1,
        email: 'admin@test.com',
        type: 'admin' as const,
        iat: Date.now(),
        exp: Date.now() + 3600000,
      };

      mockAuthService.validateUser.mockResolvedValue(mockAdmin);

      const result = await strategy.validate(payload);

      expect(result).toEqual(mockAdmin);
      expect(mockAuthService.validateUser).toHaveBeenCalledWith(payload);
    });

    it('should validate master admin payload successfully', async () => {
      const payload = {
        sub: 1,
        email: 'master@test.com',
        type: 'master_admin' as const,
        iat: Date.now(),
        exp: Date.now() + 3600000,
      };

      mockAuthService.validateUser.mockResolvedValue(mockMasterAdmin);

      const result = await strategy.validate(payload);

      expect(result).toEqual(mockMasterAdmin);
      expect(mockAuthService.validateUser).toHaveBeenCalledWith(payload);
    });

    it('should validate user payload successfully', async () => {
      const payload = {
        sub: 1,
        email: 'user@test.com',
        type: 'user' as const,
        iat: Date.now(),
        exp: Date.now() + 3600000,
      };

      mockAuthService.validateUser.mockResolvedValue(mockUser);

      const result = await strategy.validate(payload);

      expect(result).toEqual(mockUser);
      expect(mockAuthService.validateUser).toHaveBeenCalledWith(payload);
    });

    it('should throw UnauthorizedException when user validation fails', async () => {
      const payload = {
        sub: 999,
        email: 'nonexistent@test.com',
        type: 'admin' as const,
        iat: Date.now(),
        exp: Date.now() + 3600000,
      };

      mockAuthService.validateUser.mockRejectedValue(
        new UnauthorizedException('Invalid token'),
      );

      await expect(strategy.validate(payload)).rejects.toThrow(
        new UnauthorizedException('Invalid token'),
      );
    });

    it('should throw UnauthorizedException when user is disabled', async () => {
      const payload = {
        sub: 1,
        email: 'admin@test.com',
        type: 'admin' as const,
        iat: Date.now(),
        exp: Date.now() + 3600000,
      };

      mockAuthService.validateUser.mockRejectedValue(
        new UnauthorizedException('Account is disabled'),
      );

      await expect(strategy.validate(payload)).rejects.toThrow(
        new UnauthorizedException('Account is disabled'),
      );
    });

    it('should handle payload with missing required fields', async () => {
      const payload = {
        sub: 1,
        // Missing email and type
        iat: Date.now(),
        exp: Date.now() + 3600000,
      };

      mockAuthService.validateUser.mockRejectedValue(
        new UnauthorizedException('Invalid token payload'),
      );

      await expect(strategy.validate(payload as any)).rejects.toThrow(
        new UnauthorizedException('Invalid token payload'),
      );
    });

    it('should handle payload with invalid user type', async () => {
      const payload = {
        sub: 1,
        email: 'test@test.com',
        type: 'invalid_type',
        iat: Date.now(),
        exp: Date.now() + 3600000,
      };

      mockAuthService.validateUser.mockRejectedValue(
        new UnauthorizedException('Invalid user type'),
      );

      await expect(strategy.validate(payload as any)).rejects.toThrow(
        new UnauthorizedException('Invalid user type'),
      );
    });

    it('should handle expired token payload', async () => {
      const payload = {
        sub: 1,
        email: 'admin@test.com',
        type: 'admin' as const,
        iat: Date.now() - 7200000, // 2 hours ago
        exp: Date.now() - 3600000, // 1 hour ago (expired)
      };

      // JWT library would typically handle this, but we can test our service response
      mockAuthService.validateUser.mockRejectedValue(
        new UnauthorizedException('Token expired'),
      );

      await expect(strategy.validate(payload)).rejects.toThrow(
        new UnauthorizedException('Token expired'),
      );
    });

    it('should handle malformed payload', async () => {
      const payload = null;

      mockAuthService.validateUser.mockRejectedValue(
        new UnauthorizedException('Invalid token'),
      );

      await expect(strategy.validate(payload as any)).rejects.toThrow(
        new UnauthorizedException('Invalid token'),
      );
    });
  });
});
