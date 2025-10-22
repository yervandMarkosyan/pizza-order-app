import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  OneToMany,
  JoinTable,
  ManyToMany,
} from 'typeorm';
import { Pizza } from '../../entities/pizza.entity';

@Entity()
export class PizzaOrder {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  placedAt: Date;

  @Column()
  deliveryName: string;

  @Column()
  deliveryStreet: string;

  @Column()
  deliveryCity: string;

  @Column()
  deliveryState: string;

  @Column()
  deliveryZip: string;

  @Column()
  ccNumber: string;

  @Column()
  ccExpiration: string;

  @Column()
  ccCVV: string;

  @ManyToMany(() => Pizza)
  @JoinTable()
  pizzas: Pizza[];
}
