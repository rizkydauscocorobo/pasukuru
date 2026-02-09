import { Inject, Injectable } from '@nestjs/common';
import { NodeSSH } from 'node-ssh';

@Injectable()
export class SshExecutorService {
  constructor(
    @Inject('SSH_USER') private readonly sshUser: string,
    @Inject('SSH_IP') private readonly sshIp: string,
    @Inject('SSH_PASSWORD') private readonly sshPassword: string,
  ) {}

  async sshClient() {
    return new NodeSSH();
  }

  async testExecuteCommand() {
    if (!this.sshUser || !this.sshIp || !this.sshPassword) {
      throw new Error('SSH_USER, SSH_IP, and SSH_PASSWORD must be provided');
    }

    const client = await this.sshClient();
    await client
      .connect({
        host: this.sshIp,
        username: this.sshUser,
        password: this.sshPassword,
        strictHostKeyChecking: 'no',
      })
      .then(() => {
        client.execCommand('ls -la').then((result) => {
          console.log(result.stdout);
        });
      });
  }

  async applyServerScript(domainName: string, script: string) {
    if (!this.sshUser || !this.sshIp || !this.sshPassword) {
      throw new Error('SSH_USER, SSH_IP, and SSH_PASSWORD must be provided');
    }

    const client = await this.sshClient();
    await client.connect({
      host: this.sshIp,
      username: this.sshUser,
      password: this.sshPassword,
      strictHostKeyChecking: 'no',
    });

    const scriptSh = `/home/nginx-executor/scripts/${script}`;
    const command = `sudo ${scriptSh} ${domainName}`;

    const result = await client.execCommand(command);

    if (result.code === 0) {
      console.log(result.stdout);
    } else if (result.code === 1) {
      console.error(result.stderr);
      throw new Error('Error applying server script');
    } else {
      console.error(result.stderr);
      throw new Error('Unknown error applying server script');
    }
  }

  async registerMailDomain(
    mailAddress: string,
    userName: string,
    password: string,
    script: string,
  ) {
    if (!this.sshUser || !this.sshIp || !this.sshPassword) {
      throw new Error('SSH_USER, SSH_IP, and SSH_PASSWORD must be provided');
    }

    const client = await this.sshClient();
    await client.connect({
      host: this.sshIp,
      username: this.sshUser,
      password: this.sshPassword,
      strictHostKeyChecking: 'no',
    });

    const scriptSh = `/home/nginx-executor/scripts/${script}`;
    const command = `sudo ${scriptSh} ${mailAddress} ${userName} ${password}`;

    const result = await client.execCommand(command);

    if (result.code === 0) {
      console.log(result.stdout);
    } else if (result.code === 1) {
      console.error(result.stderr);
      throw new Error('Error applying server script');
    } else {
      console.error(result.stderr);
      throw new Error('Unknown error applying server script');
    }
  }
}
