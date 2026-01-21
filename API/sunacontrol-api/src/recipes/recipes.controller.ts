import {
  Controller,
  Post,
  Get,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
} from '@nestjs/common';

import { RecipesService } from './recipes.service';
import { CreateRecipeDto } from './dto/create-recipe.dto';
import { UpdateRecipeDTO } from './dto/update-recipe.dto';
import { JwtAuthGuard } from 'src/auth/jwt/auth-guard';
import { RolesGuard } from 'src/roles/roles.guard';
import { Roles } from 'src/roles/roles.decorator';
@UseGuards(JwtAuthGuard, RolesGuard)

@Controller('recipes')
export class RecipesController {
  constructor(private readonly service: RecipesService) {}
  @Roles('ADMIN')
  @Post()
  create(@Body() dto: CreateRecipeDto) {
    return this.service.create(dto);
  }
  @Roles('ADMIN')
  @Get()
  findAll() {
    return this.service.findAll();
  }
  @Roles('ADMIN')
  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.service.findOne(+id);
  }
  @Roles('ADMIN')
  @Put()
  update(@Body() dto: UpdateRecipeDTO) {
    return this.service.update(dto);
  }
  @Roles('ADMIN')
  @Delete(':id')
  delete(@Param('id') id: number) {
    return this.service.delete({ id });
  }

  // consumir estoque pela receita
  @Post(':id/produce')
  produce(
    @Param('id') id: number,
    @Body('quantidade') quantidade: number,
  ) {
    return this.service.produce(+id, quantidade);
  }
}
