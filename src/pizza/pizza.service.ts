import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Pizza } from './entities/pizza.entity';
import { IngredientType, PizzaIngredient } from './entities/pizza-ingredient.entity';
import { CreatePizzaDto } from './dto/create-pizza.dto';
import { In } from 'typeorm';

@Injectable()
export class PizzaService {
  constructor(
    @InjectRepository(Pizza)
    private readonly pizzaRepo: Repository<Pizza>,
    @InjectRepository(PizzaIngredient)
    private readonly ingredientRepo: Repository<PizzaIngredient>,
  ) {}

  async seedIngredients() {
    const ingredients = [
      // Crusts
      { id: 'THIN', name: 'Thin Crust', type: IngredientType.CRUST },
      { id: 'THCK', name: 'Thick Crust', type: IngredientType.CRUST },
      { id: 'SFTD', name: 'Stuffed Crust', type: IngredientType.CRUST },
      // Sauces
      { id: 'TMTO', name: 'Tomato Sauce', type: IngredientType.SAUCE },
      { id: 'ALFR', name: 'Alfredo Sauce', type: IngredientType.SAUCE },
      { id: 'PSTO', name: 'Pesto Sauce', type: IngredientType.SAUCE },
      // Cheeses
      { id: 'MOZZ', name: 'Mozzarella', type: IngredientType.CHEESE },
      { id: 'CHED', name: 'Cheddar', type: IngredientType.CHEESE },
      { id: 'GOAT', name: 'Goat Cheese', type: IngredientType.CHEESE },
      // Toppings
      { id: 'PEPR', name: 'Pepperoni', type: IngredientType.TOPPING },
      { id: 'OLIV', name: 'Olives', type: IngredientType.TOPPING },
      { id: 'MUSH', name: 'Mushrooms', type: IngredientType.TOPPING },
      { id: 'ONIO', name: 'Onions', type: IngredientType.TOPPING },
      { id: 'BELL', name: 'Bell Peppers', type: IngredientType.TOPPING },
    ];

    await this.ingredientRepo.save(ingredients);
  }

  async getIngredientsByType(type: IngredientType): Promise<PizzaIngredient[]> {
  const results = await this.ingredientRepo.find({ where: { type } });
  return results;
}


  async create(pizzaDto: CreatePizzaDto): Promise<Pizza> {
    const ingredientEntities = await this.ingredientRepo.find({
      where: { id: In(pizzaDto.ingredients) },
    });

    const pizza = this.pizzaRepo.create({
      name: pizzaDto.name,
      ingredients: ingredientEntities,
    });

    return this.pizzaRepo.save(pizza);
  }

  async findAll(): Promise<Pizza[]> {
    return this.pizzaRepo.find({ relations: ['ingredients'] });
  }
}