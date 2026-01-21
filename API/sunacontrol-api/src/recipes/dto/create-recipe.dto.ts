import {
  IsString,
  IsBoolean,
  IsOptional,
  IsArray,
  ValidateNested,
  IsNumber,
} from 'class-validator';
import { Type } from 'class-transformer';

class CreateRecipeItemDto {
  @IsNumber()
  item_id: number;

  @IsString()
  item_name: string;

  @IsNumber()
  percentual: number;
}

export class CreateRecipeDto {
  @IsString()
  recipe_name: string;

  @IsOptional()
  @IsBoolean()
  is_using?: boolean;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateRecipeItemDto)
  items: CreateRecipeItemDto[];
}
