// src/pizza/pizza.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Pizza } from './entities/pizza.entity';
import { PizzaIngredient } from './entities/pizza-ingredient.entity';
import { PizzaService } from './pizza.service';
import { PizzaController } from './pizza.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Pizza, PizzaIngredient])],
  providers: [PizzaService],
  controllers: [PizzaController],
   exports: [TypeOrmModule],
})
export class PizzaModule {}
