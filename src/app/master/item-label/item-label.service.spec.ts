import { Test, TestingModule } from '@nestjs/testing';
import { ItemLabelService } from './item-label.service';

describe('ItemLabelService', () => {
  let service: ItemLabelService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ItemLabelService],
    }).compile();

    service = module.get<ItemLabelService>(ItemLabelService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
