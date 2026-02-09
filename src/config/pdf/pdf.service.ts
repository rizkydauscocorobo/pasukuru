import { Injectable } from '@nestjs/common';
import * as path from 'path';
import * as fs from 'fs';
import puppeteer from 'puppeteer';
import * as Handlebars from 'handlebars';
import { FileService } from 'src/app/master/file/file.service';
import { OrderProfit } from 'src/app/order/entities/order-profit.entity';
import { Agent } from 'src/app/master/agent/entities/agent.entity';
import { IssueTransferPaymentDto } from 'src/app/master/agent-profit/dto/issue-transfer-payment.dto';
import { paymentMethodLabel } from 'src/app/master/payment-method/enums/payment-method-enum';
import { formatJapaneseDate, formatDateTimeShort } from 'src/utils/dateformat';

@Injectable()
export class PdfService {
  private readonly TEMPLATE_PATH = path.join(__dirname, 'templates');
  private readonly FONTS_PATH = path.join(this.TEMPLATE_PATH, 'fonts');
  private fontCache: { regular?: string; bold?: string } = {};

  constructor(private readonly fileService: FileService) {}

  private async embedFonts(): Promise<string> {
    const regularFontPath = path.join(this.FONTS_PATH, 'migmix-2p-regular.ttf');
    const boldFontPath = path.join(this.FONTS_PATH, 'migmix-2p-bold.ttf');

    // Load fonts once and cache
    if (!this.fontCache.regular && fs.existsSync(regularFontPath)) {
      const fontBuffer = fs.readFileSync(regularFontPath);
      this.fontCache.regular = fontBuffer.toString('base64');
    }
    if (!this.fontCache.bold && fs.existsSync(boldFontPath)) {
      const fontBuffer = fs.readFileSync(boldFontPath);
      this.fontCache.bold = fontBuffer.toString('base64');
    }

    if (!this.fontCache.regular || !this.fontCache.bold) {
      console.warn('Fonts not found, using system fonts');
      return `
        @font-face {
          font-family: 'migmix';
          src: local(sans-serif);
        }
      `;
    }

    return `
      @font-face {
        font-family: 'migmix';
        font-style: normal;
        font-weight: normal;
        src: url(data:font/truetype;charset=utf-8;base64,${this.fontCache.regular}) format('truetype');
      }
      @font-face {
        font-family: 'migmix';
        font-style: normal;
        font-weight: bold;
        src: url(data:font/truetype;charset=utf-8;base64,${this.fontCache.bold}) format('truetype');
      }
    `;
  }

  private async compileTemplate(templateName: string, data?: any) {
    const template = path.join(this.TEMPLATE_PATH, `${templateName}.hbs`);
    let html = fs.readFileSync(template, 'utf8');

    // Embed custom fonts
    const fontStyles = await this.embedFonts();
    html = html.replace(/@font-face\s*{[^}]*}/gs, '');
    html = html.replace(/font-family:\s*migmix;/g, 'font-family: migmix;');
    html = html.replace(/(<style>)/, `$1${fontStyles}`);

    const handlebars = Handlebars.compile(html);
    return handlebars(data || {});
  }

  async generateTestPDF() {
    const handlebarsTemplate = await this.compileTemplate('simple-test');

    const browser = await puppeteer.launch({
      headless: true,
      executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || undefined,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-accelerated-2d-canvas',
        '--no-first-run',
        '--no-zygote',
        '--disable-gpu',
        '--disable-software-rasterizer',
      ],
    });
    const page = await browser.newPage();

    await page.setContent(handlebarsTemplate, {
      waitUntil: 'load',
      timeout: 120000,
    });

    const pdfBuffer = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: { top: '30mm', right: '15mm', bottom: '20mm', left: '15mm' },
      timeout: 120000,
    });

    await browser.close();

    const filename = `${Date.now()}-test.pdf`;
    const basePath = 'uploads/pdf';
    const filePath = path.join(process.cwd(), basePath, filename);
    if (!fs.existsSync(filePath)) {
      fs.mkdirSync(path.dirname(filePath), { recursive: true });
    }

    fs.writeFileSync(filePath, pdfBuffer);

    await this.fileService.createDataOnly({
      name: filename,
      path: `${basePath}/${filename}`,
      adminId: 1,
    });

    return { filename, filePath };
  }

  async generateAgentProfitPDFStatement(
    orderProfits: OrderProfit[],
    agent: Agent,
    issueTransferPaymentDto: IssueTransferPaymentDto,
    sumProfit: number,
  ) {
    const maxDummyRow = 15;
    const orderProfitsLength = orderProfits.length;
    const dummyRows = Array.from(
      { length: maxDummyRow - orderProfitsLength },
      (_, index) => index + 1,
    );

    // Format createdAt dates for display
    const formattedOrderProfits = orderProfits.map((orderProfit) => ({
      ...orderProfit,
      paymentMethodTypeLabel: paymentMethodLabel(
        orderProfit.order.paymentMethodTypeId,
      ),
      totalProfit: orderProfit.getTotalProfit(),
      createdAtFormatted: formatDateTimeShort(new Date(orderProfit.createdAt)),
    }));

    const handlebarsTemplate = await this.compileTemplate(
      'agent-profit-pdf-statement',
      {
        orderProfits: formattedOrderProfits,
        agent,
        issueTransferPaymentDto,
        currentDate: formatJapaneseDate(new Date()),
        formattedTransferDate: formatJapaneseDate(
          new Date(issueTransferPaymentDto.transferDate),
        ),
        sumProfit,
        dummyRows,
      },
    );

    const browser = await puppeteer.launch({
      headless: true,
      executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || undefined,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-accelerated-2d-canvas',
        '--no-first-run',
        '--no-zygote',
        '--disable-gpu',
        '--disable-software-rasterizer',
      ],
    });

    const page = await browser.newPage();

    // Use 'load' instead of 'networkidle0' since fonts are embedded as base64
    // This avoids waiting for network requests that won't happen with embedded fonts
    await page.setContent(handlebarsTemplate, {
      waitUntil: 'load',
      timeout: 120000, // 2 minutes timeout
    });

    // Wait a bit for fonts to render
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const pdfBuffer = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: { top: '10mm', right: '15mm', bottom: '20mm', left: '15mm' },
      timeout: 120000,
    });

    await browser.close();

    const filename = `${Date.now()}-agent-profit-pdf-statement.pdf`;
    const basePath = 'uploads/pdf';
    const filePath = path.join(process.cwd(), basePath, filename);
    if (!fs.existsSync(filePath)) {
      fs.mkdirSync(path.dirname(filePath), { recursive: true });
    }

    fs.writeFileSync(filePath, pdfBuffer);

    const fileData = await this.fileService.createDataOnly({
      name: filename,
      path: `${basePath}/${filename}`,
      adminId: 1,
    });

    return {
      fileData,
      filePath,
    };
  }
}
