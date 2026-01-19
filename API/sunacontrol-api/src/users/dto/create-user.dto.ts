import { IsNotEmpty, IsString, MaxLength, MinLength, Matches, IsInt } from 'class-validator';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(50, { message: 'Nome deve ter no máximo 50 caracteres' })
  nome: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(30, { message: 'Apelido deve ter no máximo 30 caracteres' })
  apelido: string;

  @IsString()
  @IsNotEmpty()
  @Matches(/^\d{11}$/, { message: 'CPF deve ter exatamente 11 números' })
  cpf: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(6, { message: 'Senha deve ter no mínimo 6 caracteres' })
  @MaxLength(20, { message: 'Senha deve ter no máximo 20 caracteres' })
  senha: string;
  @IsNotEmpty()
  role: number;
}
