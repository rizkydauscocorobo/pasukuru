import { Test, TestingModule } from '@nestjs/testing';
import { SaleTypeController } from './sale-type.controller';

describe('SaleTypeController', () => {
  let controller: SaleTypeController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SaleTypeController],
    }).compile();

    controller = module.get<SaleTypeController>(SaleTypeController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
