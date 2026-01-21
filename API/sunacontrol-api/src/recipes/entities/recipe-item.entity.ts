import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { RecipeEntity } from './recipe.entity';
import { StockEntity } from '../../stock/entities/stock.entity';

@Entity('recipes_items')
export class RecipeItemEntity {
  @PrimaryGeneratedColumn()
  id: number;

  // FK -> recipes.id
  @ManyToOne(() => RecipeEntity, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'recipe_id' })
  recipe: RecipeEntity;

  // FK -> stock.id
  @ManyToOne(() => StockEntity, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'item_id' })
  item: StockEntity;

  // coluna física na tabela
  @Column({ type: 'varchar', length: 100 })
  item_name: string;

  @Column({ type: 'decimal', precision: 5, scale: 2 })
  percentual: number;
}
