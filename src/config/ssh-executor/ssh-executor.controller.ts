import { Controller, Get } from '@nestjs/common';
import { SshExecutorService } from './ssh-executor.service';

@Controller('api/v1/ssh-executor')
export class SshExecutorController {
  constructor(private readonly sshExecutorService: SshExecutorService) {}

  @Get('test')
  async testExecuteCommand() {
    return this.sshExecutorService.testExecuteCommand();
  }
}
