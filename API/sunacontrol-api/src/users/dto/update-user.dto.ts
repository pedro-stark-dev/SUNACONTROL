import {
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
  Matches,
  IsNumber,
  IsNotEmpty,
} from 'class-validator';

export class UpdateUserDto {
  @IsNumber()
  @IsNotEmpty()
  id: number;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  nome?: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  apelido?: string;

  @IsOptional()
  @IsString()
  @Matches(/^\d{11}$/)
  cpf?: string;

  @IsOptional()
  @IsString()
  @MinLength(6)
  @MaxLength(20)
  senha?: string;

  @IsOptional()
  @IsNumber()
  role?: number;
}
