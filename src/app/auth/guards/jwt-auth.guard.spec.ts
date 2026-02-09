import { Test, TestingModule } from '@nestjs/testing';
import { ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtAuthGuard } from './jwt-auth.guard';
import { JwtStrategy } from '../strategies/jwt.strategy';
import { AuthService } from '../auth.service';
import { ConfigService } from '@nestjs/config';

describe('JwtAuthGuard', () => {
  let guard: JwtAuthGuard;
  let reflector: Reflector;

  const mockReflector = {
    getAllAndOverride: jest.fn(),
  };

  const mockAuthService = {
    validateUser: jest.fn(),
  };

  const mockConfigService = {
    get: jest.fn().mockReturnValue('test-jwt-secret'),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        JwtAuthGuard,
        JwtStrategy,
        {
          provide: Reflector,
          useValue: mockReflector,
        },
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

    guard = module.get<JwtAuthGuard>(JwtAuthGuard);
    reflector = module.get<Reflector>(Reflector);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('canActivate', () => {
    let mockContext: ExecutionContext;
    let mockRequest: any;

    beforeEach(() => {
      mockRequest = {
        headers: {},
        user: null,
      };

      mockContext = {
        switchToHttp: () => ({
          getRequest: () => mockRequest,
          getResponse: () => ({}),
        }),
        getHandler: jest.fn(),
        getClass: jest.fn(),
      } as any;
    });

    it('should call parent canActivate when route is not public', async () => {
      mockReflector.getAllAndOverride.mockReturnValue(false);
      mockRequest.headers.authorization = 'Bearer valid.jwt.token';

      // Mock the parent's canActivate method
      const parentCanActivate = jest.spyOn(
        Object.getPrototypeOf(Object.getPrototypeOf(guard)),
        'canActivate',
      );
      parentCanActivate.mockResolvedValue(true);

      const result = await guard.canActivate(mockContext);

      expect(result).toBe(true);
      expect(parentCanActivate).toHaveBeenCalledWith(mockContext);
    });

    it('should throw UnauthorizedException when parent canActivate fails', async () => {
      mockReflector.getAllAndOverride.mockReturnValue(false);

      const parentCanActivate = jest.spyOn(
        Object.getPrototypeOf(Object.getPrototypeOf(guard)),
        'canActivate',
      );
      parentCanActivate.mockRejectedValue(new UnauthorizedException());

      await expect(guard.canActivate(mockContext)).rejects.toThrow(
        UnauthorizedException,
      );
    });

    it('should handle missing authorization header', async () => {
      mockReflector.getAllAndOverride.mockReturnValue(false);

      const parentCanActivate = jest.spyOn(
        Object.getPrototypeOf(Object.getPrototypeOf(guard)),
        'canActivate',
      );
      parentCanActivate.mockRejectedValue(
        new UnauthorizedException('No token provided'),
      );

      await expect(guard.canActivate(mockContext)).rejects.toThrow(
        new UnauthorizedException('No token provided'),
      );
    });

    it('should handle invalid token format', async () => {
      mockReflector.getAllAndOverride.mockReturnValue(false);
      mockRequest.headers.authorization = 'InvalidToken';

      const parentCanActivate = jest.spyOn(
        Object.getPrototypeOf(Object.getPrototypeOf(guard)),
        'canActivate',
      );
      parentCanActivate.mockRejectedValue(
        new UnauthorizedException('Invalid token format'),
      );

      await expect(guard.canActivate(mockContext)).rejects.toThrow(
        new UnauthorizedException('Invalid token format'),
      );
    });

    it('should handle expired token', async () => {
      mockReflector.getAllAndOverride.mockReturnValue(false);
      mockRequest.headers.authorization = 'Bearer expired.jwt.token';

      const parentCanActivate = jest.spyOn(
        Object.getPrototypeOf(Object.getPrototypeOf(guard)),
        'canActivate',
      );
      parentCanActivate.mockRejectedValue(
        new UnauthorizedException('Token expired'),
      );

      await expect(guard.canActivate(mockContext)).rejects.toThrow(
        new UnauthorizedException('Token expired'),
      );
    });
  });

  describe('handleRequest', () => {
    it('should return user when authentication is successful', () => {
      const mockUser = { id: 1, email: 'test@test.com', type: 'admin' };
      const mockContext = {} as ExecutionContext;

      const result = guard.handleRequest(null, mockUser, null, mockContext);

      expect(result).toEqual(mockUser);
    });

    it('should throw UnauthorizedException when user is not found', () => {
      const mockContext = {} as ExecutionContext;

      expect(() => guard.handleRequest(null, null, null, mockContext)).toThrow(
        new UnauthorizedException(),
      );
    });

    it('should throw UnauthorizedException when there is an error', () => {
      const error = new UnauthorizedException('JWT verification failed');
      const mockContext = {} as ExecutionContext;

      expect(() => guard.handleRequest(error, null, null, mockContext)).toThrow(
        error,
      );
    });

    it('should throw custom UnauthorizedException when error has message', () => {
      const error = new UnauthorizedException('Token expired');
      const mockContext = {} as ExecutionContext;

      expect(() => guard.handleRequest(error, null, null, mockContext)).toThrow(
        error,
      );
    });
  });
});
