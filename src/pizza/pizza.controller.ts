import { Controller, Get, Post, Body, Res, Req } from '@nestjs/common';
import { PizzaService } from './pizza.service';
import { CreatePizzaDto } from './dto/create-pizza.dto';
import { type Response, type Request } from 'express';
import { IngredientType } from './entities/pizza-ingredient.entity';

@Controller('design')
export class PizzaController {
  constructor(private readonly pizzaService: PizzaService) {}

  @Get()
  async renderForm(@Res() res: Response) {
    await this.pizzaService.seedIngredients();
    const crust = await this.pizzaService.getIngredientsByType(IngredientType.CRUST);
    const sauce = await this.pizzaService.getIngredientsByType(IngredientType.SAUCE);
    const cheese = await this.pizzaService.getIngredientsByType(IngredientType.CHEESE);
    const topping = await this.pizzaService.getIngredientsByType(IngredientType.TOPPING);
    res.render('design', { crust, sauce, cheese, topping, pizza: {}, errors: {} });
  }

  @Post()
async create(@Body() pizzaDto: CreatePizzaDto, @Req() req: Request, @Res() res: Response) {
  const errors: Record<string, string> = {};

  // Validation logic...
  if (!pizzaDto.ingredients || pizzaDto.ingredients.length === 0) {
    errors.ingredients = 'Please select at least one ingredient';
  }
  if (!pizzaDto.name || pizzaDto.name.trim() === '') {
    errors.name = 'Pizza name is required';
  }
  if (pizzaDto.name.length < 5) {
    errors.name = 'Pizza name must contain at least 5 characters';
  }

  if (Object.keys(errors).length > 0) {
    const crust = await this.pizzaService.getIngredientsByType(IngredientType.CRUST);
    const sauce = await this.pizzaService.getIngredientsByType(IngredientType.SAUCE);
    const cheese = await this.pizzaService.getIngredientsByType(IngredientType.CHEESE);
    const topping = await this.pizzaService.getIngredientsByType(IngredientType.TOPPING);

    return res.render('design', {
      pizza: pizzaDto,
      crust,
      sauce,
      cheese,
      topping,
      errors
    });
  }

  let existing: CreatePizzaDto[] = [];
  try {
    const raw = req.cookies?.pizzas;
    const parsed = raw ? JSON.parse(raw) : [];
    existing = Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error('Failed to parse pizzas cookie:', err);
    existing = [];
  }


  existing.push(pizzaDto);
  res.cookie('pizzas', JSON.stringify(existing), { maxAge: 3600000 });

  await this.pizzaService.create(pizzaDto);
  res.redirect('/orders/current');
}

}
