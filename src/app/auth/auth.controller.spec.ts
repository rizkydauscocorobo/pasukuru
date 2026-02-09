import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { UnauthorizedException } from '@nestjs/common';
import { LoginDto } from './dto/login.dto';
import { UserLoginDto } from './dto/user-login.dto';

describe('AuthController', () => {
  let controller: AuthController;
  let authService: AuthService;

  const mockAuthService = {
    adminLogin: jest.fn(),
    masterAdminLogin: jest.fn(),
    userLogin: jest.fn(),
    logout: jest.fn(),
    userLogout: jest.fn(),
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
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: mockAuthService,
        },
      ],
    }).compile();

    controller = module.get<AuthController>(AuthController);
    authService = module.get<AuthService>(AuthService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('adminLogin', () => {
    it('should successfully login admin', async () => {
      const loginDto: LoginDto = {
        email: 'admin@test.com',
        password: 'password',
      };

      const expectedResult = {
        access_token: 'mock-jwt-token',
        user: mockAdmin,
      };

      mockAuthService.adminLogin.mockResolvedValue(expectedResult);

      const result = await controller.adminLogin(loginDto);

      expect(result).toEqual(expectedResult);
      expect(mockAuthService.adminLogin).toHaveBeenCalledWith(loginDto);
    });

    it('should throw UnauthorizedException for invalid credentials', async () => {
      const loginDto: LoginDto = {
        email: 'admin@test.com',
        password: 'wrongpassword',
      };

      mockAuthService.adminLogin.mockRejectedValue(
        new UnauthorizedException('Password is incorrect'),
      );

      await expect(controller.adminLogin(loginDto)).rejects.toThrow(
        new UnauthorizedException('Password is incorrect'),
      );
    });

    it('should throw UnauthorizedException for non-existent email', async () => {
      const loginDto: LoginDto = {
        email: 'nonexistent@test.com',
        password: 'password',
      };

      mockAuthService.adminLogin.mockRejectedValue(
        new UnauthorizedException('Email address does not exist'),
      );

      await expect(controller.adminLogin(loginDto)).rejects.toThrow(
        new UnauthorizedException('Email address does not exist'),
      );
    });
  });

  describe('masterAdminLogin', () => {
    it('should successfully login master admin', async () => {
      const loginDto: LoginDto = {
        email: 'master@test.com',
        password: 'password',
      };

      const expectedResult = {
        access_token: 'mock-jwt-token',
        user: mockMasterAdmin,
      };

      mockAuthService.masterAdminLogin.mockResolvedValue(expectedResult);

      const result = await controller.masterAdminLogin(loginDto);

      expect(result).toEqual(expectedResult);
      expect(mockAuthService.masterAdminLogin).toHaveBeenCalledWith(loginDto);
    });

    it('should throw UnauthorizedException for invalid credentials', async () => {
      const loginDto: LoginDto = {
        email: 'master@test.com',
        password: 'wrongpassword',
      };

      mockAuthService.masterAdminLogin.mockRejectedValue(
        new UnauthorizedException('Password is incorrect'),
      );

      await expect(controller.masterAdminLogin(loginDto)).rejects.toThrow(
        new UnauthorizedException('Password is incorrect'),
      );
    });
  });

  describe('userLogin', () => {
    it('should successfully login user', async () => {
      const loginDto: UserLoginDto = {
        email: 'user@test.com',
        password: 'password',
      };

      const expectedResult = {
        access_token: 'mock-jwt-token',
        user: mockUser,
      };

      mockAuthService.userLogin.mockResolvedValue(expectedResult);

      const result = await controller.userLogin(loginDto);

      expect(result).toEqual(expectedResult);
      expect(mockAuthService.userLogin).toHaveBeenCalledWith(
        loginDto,
        undefined,
      );
    });

    it('should throw UnauthorizedException for invalid credentials', async () => {
      const loginDto: UserLoginDto = {
        email: 'user@test.com',
        password: 'wrongpassword',
      };

      mockAuthService.userLogin.mockRejectedValue(
        new UnauthorizedException('Email or password is incorrect'),
      );

      await expect(controller.userLogin(loginDto)).rejects.toThrow(
        new UnauthorizedException('Email or password is incorrect'),
      );
    });
  });

  describe('adminLogout', () => {
    it('should successfully logout admin', async () => {
      const expectedResult = { message: 'Logged out successfully' };
      mockAuthService.logout.mockResolvedValue(expectedResult);

      const mockRequest = { user: mockAdmin };
      const result = await controller.adminLogout(mockRequest);

      expect(result).toEqual(expectedResult);
      expect(mockAuthService.logout).toHaveBeenCalledWith(mockAdmin);
    });
  });

  describe('masterAdminLogout', () => {
    it('should successfully logout master admin', async () => {
      const expectedResult = { message: 'Logged out successfully' };
      mockAuthService.logout.mockResolvedValue(expectedResult);

      const mockRequest = { user: mockMasterAdmin };
      const result = await controller.masterAdminLogout(mockRequest);

      expect(result).toEqual(expectedResult);
      expect(mockAuthService.logout).toHaveBeenCalledWith(mockMasterAdmin);
    });
  });

  describe('userLogout', () => {
    it('should successfully logout user', async () => {
      const expectedResult = { message: 'Logged out successfully' };
      mockAuthService.userLogout.mockResolvedValue(expectedResult);

      const mockRequest = { user: mockUser };
      const result = await controller.userLogout(mockRequest);

      expect(result).toEqual(expectedResult);
      expect(mockAuthService.userLogout).toHaveBeenCalledWith(
        mockUser,
        undefined,
      );
    });
  });

  describe('getAdminProfile', () => {
    it('should return admin profile', async () => {
      const result = await controller.getAdminProfile(mockAdmin);

      expect(result).toEqual({
        id: mockAdmin.id,
        email: mockAdmin.email,
        company: mockAdmin.company,
        type: 'admin',
      });
    });
  });

  describe('getMasterAdminProfile', () => {
    it('should return master admin profile', async () => {
      const result = await controller.getMasterAdminProfile(mockMasterAdmin);

      expect(result).toEqual({
        id: mockMasterAdmin.id,
        email: mockMasterAdmin.email,
        type: 'master_admin',
      });
    });
  });

  describe('getUserProfile', () => {
    it('should return user profile', async () => {
      const result = await controller.getUserProfile(mockUser);

      expect(result).toEqual({
        id: mockUser.id,
        email: mockUser.email,
        name: mockUser.name,
        adminId: mockUser.adminId,
        type: 'user',
      });
    });
  });
});
