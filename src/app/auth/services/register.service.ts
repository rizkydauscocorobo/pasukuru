import { BadRequestException, Injectable } from '@nestjs/common';
import { EmailService } from 'src/email/email.service';
import {
  PreRegistrationDto,
  RegistrationProcess,
} from '../dto/registration.dto';
import { ConfigService } from '@nestjs/config';
import { createCipheriv, createDecipheriv, randomBytes, scrypt } from 'crypto';
import { promisify } from 'util';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../entities/user.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { DomainService } from '../../master/domain/domain.service';
import { encrypt } from 'src/utils/encrypt';

@Injectable()
export class RegisterService {
  constructor(
    private emailService: EmailService,
    private configService: ConfigService,
    @InjectRepository(User)
    private userRepository: Repository<User>,
    private domainService: DomainService,
  ) {}

  async sendEmailPreRegistration(body: PreRegistrationDto, url: string) {
    const user = await this.userRepository.findOne({
      where: {
        email: body.email,
      },
    });

    if (user) {
      throw new BadRequestException('User already exists');
    }
    // Setup encryption
    const iv = randomBytes(16);

    // setup expires date and token data
    const expiresDate = new Date(Date.now() + 30 * 60 * 1000);

    const tokenText = `${body.email}:${expiresDate.toISOString()}`;

    const encryptedToken = await encrypt(tokenText, iv);

    // Combine IV and encrypted data
    const tokenWithIv = Buffer.concat([iv, encryptedToken]);

    // Use URL-safe base64 encoding
    const base64Token = tokenWithIv
      .toString('base64')
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=/g, '');

    const registerUrl = `${url}/register/user/process?token=${base64Token}`;
    return this.emailService.sendWelcomeEmail(body.email, registerUrl);
  }

  async checkValidityToken(token: string) {
    try {
      console.log('Original token:', token);

      // Convert URL-safe base64 back to regular base64
      let base64Token = token.replace(/-/g, '+').replace(/_/g, '/');

      // Add padding if needed
      while (base64Token.length % 4) {
        base64Token += '=';
      }

      // Decode the token and extract IV and encrypted data
      const tokenBuffer = Buffer.from(base64Token, 'base64');

      const iv = tokenBuffer.subarray(0, 16); // First 16 bytes are IV
      const encryptedData = tokenBuffer.subarray(16); // Rest is encrypted data

      const key = (await promisify(scrypt)(
        this.configService.get<string>('ENCRYPTION_PASSWORD'),
        'salt',
        32,
      )) as Buffer;

      const decipher = createDecipheriv('aes-256-ctr', key, iv);
      const decryptedToken = Buffer.concat([
        decipher.update(encryptedData),
        decipher.final(),
      ]);

      const decryptedString = decryptedToken.toString('utf8');
      // Split only on the first colon to separate email from date
      const colonIndex = decryptedString.indexOf(':');
      const email = decryptedString.substring(0, colonIndex);
      const expiresDate = decryptedString.substring(colonIndex + 1);

      const expires = new Date(expiresDate);

      return expires.getTime() > Date.now();
    } catch (error) {
      return false;
    }
  }

  async createNewUser(body: RegistrationProcess, request?: any): Promise<User> {
    const {
      address,
      dateOfBirth,
      name,
      nameKana,
      password,
      phoneNumber,
      postalCode,
      prefectureId,
      domain,
      adminId,
      token,
    } = body;

    console.log('body', body);

    let base64Token = token.replace(/-/g, '+').replace(/_/g, '/');

    // Add padding if needed
    while (base64Token.length % 4) {
      base64Token += '=';
    }

    // Decode the token and extract IV and encrypted data
    const tokenBuffer = Buffer.from(base64Token, 'base64');

    const iv = tokenBuffer.subarray(0, 16); // First 16 bytes are IV
    const encryptedData = tokenBuffer.subarray(16); // Rest is encrypted data

    const key = (await promisify(scrypt)(
      this.configService.get<string>('ENCRYPTION_PASSWORD'),
      'salt',
      32,
    )) as Buffer;

    const decipher = createDecipheriv('aes-256-ctr', key, iv);
    const decryptedToken = Buffer.concat([
      decipher.update(encryptedData),
      decipher.final(),
    ]);

    const decryptedString = decryptedToken.toString('utf8');
    // Split only on the first colon to separate email from date
    const colonIndex = decryptedString.indexOf(':');
    const email = decryptedString.substring(0, colonIndex);

    const bcryptPassword = await bcrypt.hash(password, 10);

    // Determine admin_id based on domain or explicit adminId
    let finalAdminId = adminId || 1; // Default to 1

    if (domain) {
      // Use provided domain
      finalAdminId = await this.domainService.getAdminIdByDomain(domain);
    } else if (request) {
      // Extract domain from request if not provided in body
      const requestDomain =
        this.domainService.extractDomainFromRequest(request);
      finalAdminId = await this.domainService.getAdminIdByDomain(requestDomain);
    }

    // create new user
    const user = await this.userRepository.save({
      address,
      birthDate: dateOfBirth,
      name,
      nameKana,
      password: bcryptPassword,
      phone: phoneNumber,
      postCode: postalCode,
      prefectureId,
      adminId: finalAdminId,
      isEnabled: true,
      email,
    });

    return user;
  }
}
