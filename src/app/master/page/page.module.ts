import { Module } from '@nestjs/common';
import { PageService } from './page.service';
import { PageController } from './page.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Page } from './entities/page.entity';
import { PageVersion } from './entities/page-version.entity';
import { PageComponent } from './entities/page-component.entity';
import { PageAccess } from './entities/page-access.entity';
import { AuthModule } from 'src/app/auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Page, PageVersion, PageComponent, PageAccess]),
    AuthModule,
  ],
  controllers: [PageController],
  providers: [PageService],
  exports: [PageService],
})
export class PageModule {}
