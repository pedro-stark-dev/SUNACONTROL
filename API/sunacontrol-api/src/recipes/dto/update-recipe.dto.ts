import {
  IsString,
  IsBoolean,
  IsOptional,
  IsArray,
  ValidateNested,
  IsNumber,
  Min,
  Max,
  IsNotEmpty,
} from 'class-validator';
import { Type } from 'class-transformer';

class UpdateRecipeItemDto {
  @IsOptional()
  @IsNumber()
  item_id?: number;

  @IsOptional()
  @IsString()
  item_name?: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100)
  percentual?: number;
}

export class UpdateRecipeDTO {
  @IsNumber()
  @IsNotEmpty()
  id: number;

  @IsOptional()
  @IsString()
  recipe_name?: string;

  @IsOptional()
  @IsBoolean()
  is_using?: boolean;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UpdateRecipeItemDto)
  items?: UpdateRecipeItemDto[];
}
