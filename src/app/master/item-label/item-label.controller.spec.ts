import { Test, TestingModule } from '@nestjs/testing';
import { ItemLabelController } from './item-label.controller';
import { ItemLabelService } from './item-label.service';

describe('ItemLabelController', () => {
  let controller: ItemLabelController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ItemLabelController],
      providers: [ItemLabelService],
    }).compile();

    controller = module.get<ItemLabelController>(ItemLabelController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
