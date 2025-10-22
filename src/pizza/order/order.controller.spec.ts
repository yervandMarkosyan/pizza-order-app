import { Test, TestingModule } from '@nestjs/testing';
import { OrderController } from './order.controller';
import { OrderService } from './order.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { PizzaOrder } from './entities/pizza-order.entity';
import { Pizza } from '../entities/pizza.entity';

describe('OrderController', () => {
  let controller: OrderController;

  beforeEach(async () => {
    const mockOrderRepo = {
      find: jest.fn(),
      save: jest.fn(),
    };
    const mockPizzaRepo = {
      find: jest.fn(),
      save: jest.fn(),
    }

    const module: TestingModule = await Test.createTestingModule({
      controllers: [OrderController],
      providers: [
        OrderService,
        {
          provide: getRepositoryToken(PizzaOrder),
          useValue: mockOrderRepo,
        },
        {
          provide: getRepositoryToken(Pizza),
          useValue: mockPizzaRepo,
        }
      ],
    }).compile();

    controller = module.get<OrderController>(OrderController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
