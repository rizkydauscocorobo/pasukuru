import { Module } from '@nestjs/common';
import { PdfService } from './pdf.service';
import { FileModule } from 'src/app/master/file/file.module';

@Module({
  imports: [FileModule],
  providers: [PdfService],
  exports: [PdfService],
})
export class PdfModule {}
