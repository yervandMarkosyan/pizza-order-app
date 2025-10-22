import { IsString, IsArray, ArrayNotEmpty } from 'class-validator';

export class CreatePizzaDto {
  @IsString()
  name: string;

  @IsArray()
  @ArrayNotEmpty()
  ingredients: string[]; 
}
