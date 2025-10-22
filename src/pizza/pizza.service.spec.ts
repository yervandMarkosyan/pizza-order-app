import { Test, TestingModule } from '@nestjs/testing';
import { PizzaService } from './pizza.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Pizza } from './entities/pizza.entity';
import { PizzaIngredient } from './entities/pizza-ingredient.entity';

describe('PizzaService', () => {
  let service: PizzaService;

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

    service = module.get<PizzaService>(PizzaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
