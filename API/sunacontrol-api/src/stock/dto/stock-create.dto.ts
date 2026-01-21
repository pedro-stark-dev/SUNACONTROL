import { IsNotEmpty, IsOptional, IsString, IsNumber, Min } from 'class-validator';

export class StockCreateDto {
    @IsNotEmpty({ message: 'O nome do item é obrigatório' })
    @IsString()
    nome: string;

    @IsNotEmpty({ message: 'A quantidade em kg é obrigatória' })
    @IsNumber()
    @Min(0, { message: 'A quantidade não pode ser negativa' })
    quantidade_kg: number; 

    @IsOptional()
    @IsString()
    tipo?: string;

    @IsOptional()
    @IsString()
    descricao?: string;

    @IsNotEmpty({ message: 'A data de entrada é obrigatória' })
    entry_at: string; 
}
