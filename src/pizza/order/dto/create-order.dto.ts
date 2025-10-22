// src/order/dto/create-order.dto.ts
import { IsString, IsNotEmpty, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { CreatePizzaDto } from '../../dto/create-pizza.dto';

export class CreateOrderDto {
  @IsString()
  @IsNotEmpty()
  deliveryName: string;

  @IsString()
  deliveryStreet: string;

  @IsString()
  deliveryCity: string;

  @IsString()
  deliveryState: string;

  @IsString()
  deliveryZip: string;

  @IsString()
  ccNumber: string;

  @IsString()
  ccExpiration: string;

  @IsString()
  ccCVV: string;

    @IsArray()
    pizzas: number[];

}
