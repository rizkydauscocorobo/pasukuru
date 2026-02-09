import { Controller, Get, Param } from '@nestjs/common';
import { PrefType } from './interfaces/prefecture-type-interface';
import { PrefTypeEnum } from './enums/prefecture-type-enum';

@Controller('api/v1/prefecture-type')
export class PrefectureTypeController {
  @Get()
  async findAll(): Promise<PrefType[]> {
    return Object.values(PrefTypeEnum)
      .filter((value) => typeof value === 'number')
      .map((id) => ({
        id: id as number,
        label: this.getLabel(id as PrefTypeEnum),
      }));
  }

  @Get(':id')
  async findOne(@Param('id') id: number): Promise<PrefType> {
    const prefType = Object.values(PrefTypeEnum).find((value) => value === id);

    if (!prefType) {
      throw new Error('Prefecture type not found');
    }

    return {
      id: id,
      label: this.getLabel(id as PrefTypeEnum),
    };
  }

  private getLabel(type: PrefTypeEnum): string {
    switch (type) {
      case PrefTypeEnum.HOKKAIDO:
        return '北海道';
      case PrefTypeEnum.AOMORI:
        return '青森県';
      case PrefTypeEnum.IWATE:
        return '岩手県';
      case PrefTypeEnum.MIYAGI:
        return '宮城県';
      case PrefTypeEnum.AKITA:
        return '秋田県';
      case PrefTypeEnum.YAMAGATA:
        return '山形県';
      case PrefTypeEnum.FUKUSHIMA:
        return '福島県';
      case PrefTypeEnum.IBARAKI:
        return '茨城県';
      case PrefTypeEnum.TOCHIGI:
        return '栃木県';
      case PrefTypeEnum.GUNMA:
        return '群馬県';
      case PrefTypeEnum.SAITAMA:
        return '埼玉県';
      case PrefTypeEnum.CHIBA:
        return '千葉県';
      case PrefTypeEnum.TOKYO:
        return '東京都';
      case PrefTypeEnum.KANAGAWA:
        return '神奈川県';
      case PrefTypeEnum.NIIGATA:
        return '新潟県';
      case PrefTypeEnum.TOYAMA:
        return '富山県';
      case PrefTypeEnum.ISHIKAWA:
        return '石川県';
      case PrefTypeEnum.FUKUI:
        return '福井県';
      case PrefTypeEnum.YAMANASHI:
        return '山梨県';
      case PrefTypeEnum.NAGANO:
        return '長野県';
      case PrefTypeEnum.GIFU:
        return '岐阜県';
      case PrefTypeEnum.SHIZUOKA:
        return '静岡県';
      case PrefTypeEnum.AICHI:
        return '愛知県';
      case PrefTypeEnum.MIE:
        return '三重県';
      case PrefTypeEnum.SHIGA:
        return '滋賀県';
      case PrefTypeEnum.KYOTO:
        return '京都府';
      case PrefTypeEnum.OSAKA:
        return '大阪府';
      case PrefTypeEnum.HYOGO:
        return '兵庫県';
      case PrefTypeEnum.NARA:
        return '奈良県';
      case PrefTypeEnum.WAKAYAMA:
        return '和歌山県';
      case PrefTypeEnum.TOTTORI:
        return '鳥取県';
      case PrefTypeEnum.SHIMANE:
        return '島根県';
      case PrefTypeEnum.OKAYAMA:
        return '岡山県';
      case PrefTypeEnum.HIROSHIMA:
        return '広島県';
      case PrefTypeEnum.YAMAGUCHI:
        return '山口県';
      case PrefTypeEnum.TOKUSHIMA:
        return '徳島県';
      case PrefTypeEnum.KAGAWA:
        return '香川県';
      case PrefTypeEnum.EHIME:
        return '愛媛県';
      case PrefTypeEnum.KOCHI:
        return '高知県';
      case PrefTypeEnum.FUKUOKA:
        return '福岡県';
      case PrefTypeEnum.SAGA:
        return '佐賀県';
      case PrefTypeEnum.NAGASAKI:
        return '長崎県';
      case PrefTypeEnum.KUMAMOTO:
        return '熊本県';
      case PrefTypeEnum.OITA:
        return '大分県';
      case PrefTypeEnum.MIYAZAKI:
        return '宮崎県';
      case PrefTypeEnum.KAGOSHIMA:
        return '鹿児島県';
      case PrefTypeEnum.OKINAWA:
        return '沖縄県';
      default:
        return 'Unknown';
    }
  }
}
