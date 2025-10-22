import { Test, TestingModule } from '@nestjs/testing';
import { PizzaController } from './pizza.controller';
import { PizzaService } from './pizza.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Pizza } from './entities/pizza.entity';
import { PizzaIngredient } from './entities/pizza-ingredient.entity';

describe('PizzaController', () => {
  let controller: PizzaController;

  beforeEach(async () => {
    const mockPizzaRepo = {
      find: jest.fn(),
      save: jest.fn(),
    };

    const mockPizzaIngredRepo = {
      find: jest.fn(),
      save: jest.fn(),
    };


    const module: TestingModule = await Test.createTestingModule({
      controllers: [PizzaController],
      providers: [
        PizzaService,
        {
          provide: getRepositoryToken(Pizza),
          useValue: mockPizzaRepo,
        },
        {
          provide: getRepositoryToken(PizzaIngredient),
          useValue: mockPizzaIngredRepo,
                },
      ],
    }).compile();

    controller = module.get<PizzaController>(PizzaController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
