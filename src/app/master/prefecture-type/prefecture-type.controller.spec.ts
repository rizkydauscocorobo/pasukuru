import { Test, TestingModule } from '@nestjs/testing';
import { PrefectureTypeController } from './prefecture-type.controller';

describe('PrefectureTypeController', () => {
  let controller: PrefectureTypeController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PrefectureTypeController],
    }).compile();

    controller = module.get<PrefectureTypeController>(PrefectureTypeController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
