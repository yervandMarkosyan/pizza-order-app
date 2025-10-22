import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PizzaOrder } from './entities/pizza-order.entity';
import { OrderService } from './order.service';
import { OrderController } from './order.controller';
import { Pizza } from '../entities/pizza.entity';
import { PizzaModule } from '../pizza.module';

@Module({
  imports: [TypeOrmModule.forFeature([PizzaOrder]), PizzaModule],
  providers: [OrderService],
  controllers: [OrderController],
})
export class OrderModule {}
