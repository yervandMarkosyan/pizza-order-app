import { Test, TestingModule } from '@nestjs/testing';
import { OrderService } from './order.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { PizzaOrder } from './entities/pizza-order.entity';
import { Pizza } from '../entities/pizza.entity';

describe('OrderService', () => {
  let service: OrderService;

  beforeEach(async () => {
    const mockOrderRepo = {
      find: jest.fn(),
      save: jest.fn(),
    };
    const mockPizzaRepo = {
      find: jest.fn(),
      save: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        OrderService,
        {
          provide: getRepositoryToken(PizzaOrder),
          useValue: mockOrderRepo,
        },
        {
    provide: getRepositoryToken(Pizza),
    useValue: mockPizzaRepo,
  },
      ],
    }).compile();

    service = module.get<OrderService>(OrderService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
