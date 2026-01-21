import { IsNumber } from 'class-validator';

export class DeleteRecipeDTO {
  @IsNumber()
  id: number;
}
