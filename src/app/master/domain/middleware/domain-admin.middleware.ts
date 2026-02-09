import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { DomainService } from '../domain.service';

// Extend the Request interface to include adminId
declare global {
  namespace Express {
    interface Request {
      adminId?: number;
      domain?: string;
    }
  }
}

@Injectable()
export class DomainAdminMiddleware implements NestMiddleware {
  constructor(private readonly domainService: DomainService) {}

  async use(req: Request, res: Response, next: NextFunction) {
    try {
      // Extract domain from request
      const hostname = this.domainService.extractDomainFromRequest(req);

      // Get admin_id based on domain
      const adminId = await this.domainService.getAdminIdByDomain(hostname);

      // Attach admin_id to request object
      req.adminId = adminId;
      req.domain = hostname;

      // Log for debugging (optional)
      console.log(`Domain: ${hostname} -> Admin ID: ${adminId}`);

      next();
    } catch (error) {
      console.error('Error in DomainAdminMiddleware:', error);
      // Set default admin_id on error
      req.adminId = 1;
      next();
    }
  }
}
