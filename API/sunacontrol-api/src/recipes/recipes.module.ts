import { Module } from '@nestjs/common';
import { RecipesController } from './recipes.controller';
import { RecipesService } from './recipes.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RecipeEntity } from './entities/recipe.entity';
import { RecipeItemEntity } from './entities/recipe-item.entity';
import { StockEntity } from 'src/stock/entities/stock.entity';
import { User } from 'src/users/users.entity';
import { RolesEntity } from 'src/roles/roles.entity';
import { UserRoleEntity } from 'src/roles/user-role.entity';
import { UsersModule } from 'src/users/users.module';
import { UsersService } from 'src/users/users.service';
import { RolesService } from 'src/roles/roles.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      RecipeEntity,
      RecipeItemEntity,
      StockEntity,
      User,
      RolesEntity,
      UserRoleEntity]),
      UsersModule
    ],
  controllers: [RecipesController],
  providers: [RecipesService, UsersService, RolesService]
})
export class RecipesModule {}
