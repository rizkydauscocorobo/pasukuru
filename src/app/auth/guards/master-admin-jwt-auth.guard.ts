import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class MasterAdminJwtAuthGuard extends AuthGuard('master-admin-jwt') {}
