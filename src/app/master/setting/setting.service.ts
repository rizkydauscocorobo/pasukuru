import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Admin } from 'src/app/auth/entities/admin.entity';
import {
  UpdateSettingDto,
  UpdateUserSettingDto,
} from './dto/update-setting.dto';
import { User } from 'src/app/auth/entities/user.entity';
import * as bcrypt from 'bcrypt';
import { ResponseSettingUserDto } from './dto/response-setting.dto';

@Injectable()
export class SettingService {
  constructor(
    @InjectRepository(Admin)
    private readonly adminRepository: Repository<Admin>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async getSetting(adminId: number): Promise<Admin> {
    const admin = await this.adminRepository.findOne({
      where: { id: adminId },
    });
    return admin;
  }

  async updateSetting(
    adminId: number,
    updateSettingDto: UpdateSettingDto,
  ): Promise<Admin> {
    const admin = await this.adminRepository.findOne({
      where: { id: adminId },
    });

    if (updateSettingDto.password) {
      updateSettingDto.password = await bcrypt.hash(
        updateSettingDto.password,
        10,
      );
    }

    if (
      updateSettingDto.businessName &&
      updateSettingDto.representativeName &&
      updateSettingDto.sellingType
    ) {
      updateSettingDto.isSetupCompleted = true;
    }

    return await this.adminRepository.save({
      ...admin,
      ...updateSettingDto,
    });
  }

  async findUserSetting(userId: number): Promise<ResponseSettingUserDto> {
    const user = await this.userRepository.findOne({
      where: { id: userId },
    });
    return {
      name: user.name,
      nameKana: user.nameKana,
      email: user.email,
      dateOfBirth: user.birthDate,
      tel: user.phone,
      postCode: user.postCode,
      prefectureId: user.prefectureId,
      address: user.address,
    };
  }

  async updateUserSetting(
    userId: number,
    updateUserSettingDto: UpdateUserSettingDto,
  ): Promise<ResponseSettingUserDto> {
    const user = await this.userRepository.findOne({
      where: { id: userId },
    });

    if (updateUserSettingDto.password) {
      updateUserSettingDto.password = await bcrypt.hash(
        updateUserSettingDto.password,
        10,
      );
    }

    const updatedUser = await this.userRepository.save({
      ...user,
      ...updateUserSettingDto,
    });
    return {
      name: updatedUser.name,
      nameKana: updatedUser.nameKana,
      email: updatedUser.email,
      dateOfBirth: updatedUser.birthDate,
      tel: updatedUser.phone,
      postCode: updatedUser.postCode,
      prefectureId: updatedUser.prefectureId,
      address: updatedUser.address,
    };
  }
}
