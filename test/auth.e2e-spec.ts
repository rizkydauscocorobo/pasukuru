import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Admin } from '../src/app/auth/entities/admin.entity';
import { MasterAdmin } from '../src/app/auth/entities/master-admin.entity';
import { User } from '../src/app/auth/entities/user.entity';
import * as bcrypt from 'bcrypt';

describe('Authentication (e2e)', () => {
  let app: INestApplication;
  let adminRepository: Repository<Admin>;
  let masterAdminRepository: Repository<MasterAdmin>;
  let userRepository: Repository<User>;

  const testAdmin = {
    email: 'admin@test.com',
    password: 'password123',
    company: 'Test Company',
    address: 'Test Address',
    isEnabled: true,
  };

  const testMasterAdmin = {
    email: 'master@test.com',
    password: 'password123',
    isEnabled: true,
  };

  const testUser = {
    email: 'user@test.com',
    password: 'password123',
    name: 'Test User',
    adminId: 1,
    isEnabled: true,
  };

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();

    adminRepository = moduleFixture.get<Repository<Admin>>(
      getRepositoryToken(Admin),
    );
    masterAdminRepository = moduleFixture.get<Repository<MasterAdmin>>(
      getRepositoryToken(MasterAdmin),
    );
    userRepository = moduleFixture.get<Repository<User>>(
      getRepositoryToken(User),
    );

    // Setup test data
    await setupTestData();
  });

  afterAll(async () => {
    await cleanupTestData();
    await app.close();
  });

  async function setupTestData() {
    // Create test admin
    const hashedPassword = await bcrypt.hash(testAdmin.password, 10);
    const admin = adminRepository.create({
      ...testAdmin,
      password: hashedPassword,
    });
    await adminRepository.save(admin);

    // Create test master admin
    const hashedMasterPassword = await bcrypt.hash(
      testMasterAdmin.password,
      10,
    );
    const masterAdmin = masterAdminRepository.create({
      ...testMasterAdmin,
      password: hashedMasterPassword,
    });
    await masterAdminRepository.save(masterAdmin);

    // Create test user
    const hashedUserPassword = await bcrypt.hash(testUser.password, 10);
    const user = userRepository.create({
      ...testUser,
      password: hashedUserPassword,
    });
    await userRepository.save(user);
  }

  async function cleanupTestData() {
    await userRepository.delete({});
    await adminRepository.delete({});
    await masterAdminRepository.delete({});
  }

  describe('/auth/admin/login (POST)', () => {
    it('should login admin with valid credentials', () => {
      return request(app.getHttpServer())
        .post('/auth/admin/login')
        .send({
          email: testAdmin.email,
          password: testAdmin.password,
        })
        .expect(201)
        .expect((res) => {
          expect(res.body).toHaveProperty('access_token');
          expect(res.body).toHaveProperty('user');
          expect(res.body.user.email).toBe(testAdmin.email);
          expect(res.body.user).not.toHaveProperty('password');
        });
    });

    it('should reject admin login with invalid email', () => {
      return request(app.getHttpServer())
        .post('/auth/admin/login')
        .send({
          email: 'nonexistent@test.com',
          password: testAdmin.password,
        })
        .expect(401)
        .expect((res) => {
          expect(res.body.message).toBe('Email address does not exist');
        });
    });

    it('should reject admin login with invalid password', () => {
      return request(app.getHttpServer())
        .post('/auth/admin/login')
        .send({
          email: testAdmin.email,
          password: 'wrongpassword',
        })
        .expect(401)
        .expect((res) => {
          expect(res.body.message).toBe('Password is incorrect');
        });
    });

    it('should reject admin login with invalid email format', () => {
      return request(app.getHttpServer())
        .post('/auth/admin/login')
        .send({
          email: 'invalid-email',
          password: testAdmin.password,
        })
        .expect(400)
        .expect((res) => {
          expect(res.body.message).toContain(
            'Please enter a valid email address',
          );
        });
    });

    it('should reject admin login with missing fields', () => {
      return request(app.getHttpServer())
        .post('/auth/admin/login')
        .send({})
        .expect(400)
        .expect((res) => {
          expect(res.body.message).toContain('Email is required');
          expect(res.body.message).toContain('Password is required');
        });
    });
  });

  describe('/auth/master-admin/login (POST)', () => {
    it('should login master admin with valid credentials', () => {
      return request(app.getHttpServer())
        .post('/auth/master-admin/login')
        .send({
          email: testMasterAdmin.email,
          password: testMasterAdmin.password,
        })
        .expect(201)
        .expect((res) => {
          expect(res.body).toHaveProperty('access_token');
          expect(res.body).toHaveProperty('user');
          expect(res.body.user.email).toBe(testMasterAdmin.email);
          expect(res.body.user).not.toHaveProperty('password');
        });
    });

    it('should reject master admin login with invalid credentials', () => {
      return request(app.getHttpServer())
        .post('/auth/master-admin/login')
        .send({
          email: testMasterAdmin.email,
          password: 'wrongpassword',
        })
        .expect(401);
    });
  });

  describe('/auth/user/login (POST)', () => {
    it('should login user with valid credentials', () => {
      return request(app.getHttpServer())
        .post('/auth/user/login')
        .send({
          email: testUser.email,
          password: testUser.password,
        })
        .expect(201)
        .expect((res) => {
          expect(res.body).toHaveProperty('access_token');
          expect(res.body).toHaveProperty('user');
          expect(res.body.user.email).toBe(testUser.email);
          expect(res.body.user).not.toHaveProperty('password');
        });
    });

    it('should reject user login with invalid credentials', () => {
      return request(app.getHttpServer())
        .post('/auth/user/login')
        .send({
          email: testUser.email,
          password: 'wrongpassword',
        })
        .expect(401)
        .expect((res) => {
          expect(res.body.message).toBe('Email or password is incorrect');
        });
    });
  });

  describe('Protected Routes', () => {
    let adminToken: string;
    let masterAdminToken: string;
    let userToken: string;

    beforeAll(async () => {
      // Get admin token
      const adminResponse = await request(app.getHttpServer())
        .post('/auth/admin/login')
        .send({
          email: testAdmin.email,
          password: testAdmin.password,
        });
      adminToken = adminResponse.body.access_token;

      // Get master admin token
      const masterAdminResponse = await request(app.getHttpServer())
        .post('/auth/master-admin/login')
        .send({
          email: testMasterAdmin.email,
          password: testMasterAdmin.password,
        });
      masterAdminToken = masterAdminResponse.body.access_token;

      // Get user token
      const userResponse = await request(app.getHttpServer())
        .post('/auth/user/login')
        .send({
          email: testUser.email,
          password: testUser.password,
        });
      userToken = userResponse.body.access_token;
    });

    describe('/auth/admin/profile (GET)', () => {
      it('should get admin profile with valid token', () => {
        return request(app.getHttpServer())
          .get('/auth/admin/profile')
          .set('Authorization', `Bearer ${adminToken}`)
          .expect(200)
          .expect((res) => {
            expect(res.body.email).toBe(testAdmin.email);
            expect(res.body).not.toHaveProperty('password');
          });
      });

      it('should reject admin profile request without token', () => {
        return request(app.getHttpServer())
          .get('/auth/admin/profile')
          .expect(401);
      });

      it('should reject admin profile request with invalid token', () => {
        return request(app.getHttpServer())
          .get('/auth/admin/profile')
          .set('Authorization', 'Bearer invalid-token')
          .expect(401);
      });
    });

    describe('/auth/master-admin/profile (GET)', () => {
      it('should get master admin profile with valid token', () => {
        return request(app.getHttpServer())
          .get('/auth/master-admin/profile')
          .set('Authorization', `Bearer ${masterAdminToken}`)
          .expect(200)
          .expect((res) => {
            expect(res.body.email).toBe(testMasterAdmin.email);
            expect(res.body).not.toHaveProperty('password');
          });
      });
    });

    describe('/auth/user/profile (GET)', () => {
      it('should get user profile with valid token', () => {
        return request(app.getHttpServer())
          .get('/auth/user/profile')
          .set('Authorization', `Bearer ${userToken}`)
          .expect(200)
          .expect((res) => {
            expect(res.body.email).toBe(testUser.email);
            expect(res.body).not.toHaveProperty('password');
          });
      });
    });

    describe('Cross-role access', () => {
      it('should reject admin token for master admin routes', () => {
        return request(app.getHttpServer())
          .get('/auth/master-admin/profile')
          .set('Authorization', `Bearer ${adminToken}`)
          .expect(401);
      });

      it('should reject user token for admin routes', () => {
        return request(app.getHttpServer())
          .get('/auth/admin/profile')
          .set('Authorization', `Bearer ${userToken}`)
          .expect(401);
      });

      it('should reject master admin token for user routes', () => {
        return request(app.getHttpServer())
          .get('/auth/user/profile')
          .set('Authorization', `Bearer ${masterAdminToken}`)
          .expect(401);
      });
    });
  });

  describe('Logout Endpoints', () => {
    let adminToken: string;
    let masterAdminToken: string;
    let userToken: string;

    beforeEach(async () => {
      // Get fresh tokens for each test
      const adminResponse = await request(app.getHttpServer())
        .post('/auth/admin/login')
        .send({
          email: testAdmin.email,
          password: testAdmin.password,
        });
      adminToken = adminResponse.body.access_token;

      const masterAdminResponse = await request(app.getHttpServer())
        .post('/auth/master-admin/login')
        .send({
          email: testMasterAdmin.email,
          password: testMasterAdmin.password,
        });
      masterAdminToken = masterAdminResponse.body.access_token;

      const userResponse = await request(app.getHttpServer())
        .post('/auth/user/login')
        .send({
          email: testUser.email,
          password: testUser.password,
        });
      userToken = userResponse.body.access_token;
    });

    describe('/auth/admin/logout (POST)', () => {
      it('should logout admin successfully', () => {
        return request(app.getHttpServer())
          .post('/auth/admin/logout')
          .set('Authorization', `Bearer ${adminToken}`)
          .expect(201)
          .expect((res) => {
            expect(res.body.message).toBe('Logged out successfully');
          });
      });
    });

    describe('/auth/master-admin/logout (POST)', () => {
      it('should logout master admin successfully', () => {
        return request(app.getHttpServer())
          .post('/auth/master-admin/logout')
          .set('Authorization', `Bearer ${masterAdminToken}`)
          .expect(201)
          .expect((res) => {
            expect(res.body.message).toBe('Logged out successfully');
          });
      });
    });

    describe('/auth/user/logout (POST)', () => {
      it('should logout user successfully', () => {
        return request(app.getHttpServer())
          .post('/auth/user/logout')
          .set('Authorization', `Bearer ${userToken}`)
          .expect(201)
          .expect((res) => {
            expect(res.body.message).toBe('Logged out successfully');
          });
      });
    });
  });
});
