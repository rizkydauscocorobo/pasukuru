import {
  Controller,
  Post,
  Body,
  Res,
  HttpStatus,
  Get,
  Query,
  Req,
} from '@nestjs/common';
import {
  PreRegistrationDto,
  RegistrationProcess,
} from './dto/registration.dto';
import { RegisterService } from './services/register.service';
import { Response, Request } from 'express';

@Controller('api/v1/register')
export class RegisterController {
  constructor(private readonly registerService: RegisterService) {}

  @Post('/pre-registration')
  async preRegistration(
    @Req() req,
    @Body() preRegistrationDto: PreRegistrationDto,
    @Res() res: Response,
  ) {
    try {
      await this.registerService.sendEmailPreRegistration(
        preRegistrationDto,
        req.headers.origin,
      );

      return res.status(HttpStatus.OK).json({
        message: 'Email sent successfully',
        data: null,
      });
    } catch (error) {
      console.log(error);
      return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        message: 'Error sending email',
        error: error.message,
      });
    }
  }

  @Get('/check-validity-token')
  async checkValidityToken(
    @Query('token') token: string,
    @Res() res: Response,
  ) {
    try {
      const isValid = await this.registerService.checkValidityToken(token);
      return res.status(HttpStatus.OK).json({
        message: 'Token validity checked',
        data: {
          isValid,
        },
      });
    } catch (error) {
      console.log(error);
      return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        message: 'Error checking token validity',
        error: error.message,
      });
    }
  }

  @Post('/process')
  async processRegistration(
    @Body() registrationProcessDto: RegistrationProcess,
    @Res() res: Response,
    @Req() req: Request,
  ) {
    try {
      const user = await this.registerService.createNewUser(
        registrationProcessDto,
        req,
      );
      return res.status(HttpStatus.CREATED).json({
        message: 'User created successfully',
        data: user,
      });
    } catch (error) {
      console.log(error);
      return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        message: 'Error creating user',
        error: error.message,
      });
    }
  }
}
