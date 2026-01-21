import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { RecipeEntity } from './entities/recipe.entity';
import { RecipeItemEntity } from './entities/recipe-item.entity';
import { StockEntity } from 'src/stock/entities/stock.entity';

import { CreateRecipeDto } from './dto/create-recipe.dto';
import { UpdateRecipeDTO } from './dto/update-recipe.dto';
import { DeleteRecipeDTO } from './dto/delete-recipe.dto';

@Injectable()
export class RecipesService {
  constructor(
    @InjectRepository(RecipeEntity)
    private readonly recipeRepo: Repository<RecipeEntity>,

    @InjectRepository(RecipeItemEntity)
    private readonly recipeItemRepo: Repository<RecipeItemEntity>,

    @InjectRepository(StockEntity)
    private readonly stockRepo: Repository<StockEntity>,
  ) {}

  // ================== UTILS ==================

  private validatePercentual(items: { percentual?: number }[]) {
    const total = items.reduce((s, i) => s + Number(i.percentual ?? 0), 0);

    if (Math.abs(total - 100) > 0.01) {
      throw new BadRequestException(
        `Percentual inválido. Total = ${total}, esperado = 100`,
      );
    }
  }

  private async disableAllRecipes() {
    await this.recipeRepo.update(
      { is_using: true },
      { is_using: false },
    );
  }

  private async getStock(item_id: number) {
    const stock = await this.stockRepo.findOne({ where: { id: item_id } });
    if (!stock) throw new NotFoundException(`Item ${item_id} not found`);
    return stock;
  }

  private async saveItems(recipe: RecipeEntity, items: any[]) {
    await this.recipeItemRepo.delete({ recipe: { id: recipe.id } });

    for (const item of items) {
      const stock = await this.getStock(item.item_id);

      await this.recipeItemRepo.save(
        this.recipeItemRepo.create({
          recipe,
          item: stock,
          item_name: item.item_name,
          percentual: item.percentual,
        }),
      );
    }
  }

  // ================== CREATE ==================

  async create(dto: CreateRecipeDto) {
    this.validatePercentual(dto.items);

    if (dto.is_using === true) {
      await this.disableAllRecipes();
    }

    const recipe = await this.recipeRepo.save(
      this.recipeRepo.create({
        recipe_name: dto.recipe_name,
        is_using: dto.is_using ?? false,
      }),
    );

    await this.saveItems(recipe, dto.items);
    return this.findOne(recipe.id);
  }

  // ================== READ ==================

  findAll() {
    return this.recipeRepo.find({
      relations: ['items', 'items.item'],
    });
  }

  async findOne(id: number) {
    const recipe = await this.recipeRepo.findOne({
      where: { id },
      relations: ['items', 'items.item'],
    });

    if (!recipe) throw new NotFoundException('Recipe not found');
    return recipe;
  }

  // ================== UPDATE ==================

  async update(dto: UpdateRecipeDTO) {
    const recipe = await this.findOne(dto.id);

    if (dto.items) this.validatePercentual(dto.items);

    if (dto.is_using === true) {
      await this.disableAllRecipes();
    }

    Object.assign(recipe, {
      recipe_name: dto.recipe_name ?? recipe.recipe_name,
      is_using: dto.is_using ?? recipe.is_using,
    });

    await this.recipeRepo.save(recipe);

    if (dto.items) {
      await this.saveItems(recipe, dto.items);
    }

    return this.findOne(recipe.id);
  }

  // ================== DELETE ==================

  async delete(dto: DeleteRecipeDTO) {
    const recipe = await this.findOne(dto.id);
    await this.recipeRepo.remove(recipe);
    return { success: true };
  }

  // ================== PRODUCE / CONSUME ==================

  async produce(recipeId: number, quantidade: number) {
    const recipe = await this.findOne(recipeId);

    for (const { percentual, item } of recipe.items) {
      const consumo = (percentual / 100) * quantidade;

      if (item.quantidade < consumo) {
        throw new BadRequestException(
          `Estoque insuficiente para ${item.nome}`,
        );
      }

      item.quantidade -= consumo;
      await this.stockRepo.save(item);
    }

    return { success: true };
  }
}
