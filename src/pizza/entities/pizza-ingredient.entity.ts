import { Entity, PrimaryColumn, Column } from 'typeorm';

export enum IngredientType {
  CRUST = 'CRUST',
  SAUCE = 'SAUCE',
  CHEESE = 'CHEESE',
  TOPPING = 'TOPPING',
}

@Entity()
export class PizzaIngredient {
  @PrimaryColumn()
  id: string;

  @Column()
  name: string;

  @Column({
    type: 'simple-enum',
    enum: IngredientType,
  })
  type: IngredientType;
}
