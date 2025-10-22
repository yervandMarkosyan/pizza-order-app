import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { PizzaOrder } from './entities/pizza-order.entity';
import { Pizza } from '../entities/pizza.entity';
import { Repository, In } from 'typeorm';

@Injectable()
export class OrderService {
  constructor(
    @InjectRepository(PizzaOrder)
    private readonly orderRepo: Repository<PizzaOrder>,
    @InjectRepository(Pizza)
    private readonly pizzaRepo: Repository<Pizza>,
  ) {}

  async create(order: PizzaOrder): Promise<PizzaOrder> {
    return this.orderRepo.save(order);
  }

  async getPizzasByIds(ids: number[]): Promise<Pizza[]> {
    return this.pizzaRepo.find({ where: { id: In(ids) } });
  }

  async getAllPizzas(): Promise<Pizza[]> {
    return this.pizzaRepo.find({ relations: ['ingredients'] });
  }
}
