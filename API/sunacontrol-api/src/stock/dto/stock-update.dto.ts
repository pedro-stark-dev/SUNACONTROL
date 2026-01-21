import { IsNotEmpty, IsOptional, IsString, IsNumber, Min, IsInt, IsDateString } from 'class-validator';

export class StockUpdateDto {
    @IsInt()
    @IsNotEmpty({ message: 'O ID do item é obrigatório' })
    id: number;

    @IsOptional()
    @IsString({ message: 'O nome deve ser texto' })
    nome?: string;

    @IsOptional()
    @IsNumber({}, { message: 'A quantidade deve ser um número' })
    @Min(0, { message: 'A quantidade não pode ser negativa' })
    quantidade_kg?: number;

    @IsOptional()
    @IsString({ message: 'O tipo deve ser texto' })
    tipo?: string;

    @IsOptional()
    @IsString({ message: 'A descrição deve ser texto' })
    descricao?: string;

    @IsOptional()
    @IsDateString({}, { message: 'A data de entrada deve ser uma data válida' })
    entry_at?: string;
}
