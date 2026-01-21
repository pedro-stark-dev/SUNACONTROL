import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { StockEntity } from './entities/stock.entity';
import { Repository } from 'typeorm';
import { StockCreateDto } from './dto/stock-create.dto';
import { StockUpdateDto } from './dto/stock-update.dto';

@Injectable()
export class StockService {
    constructor(
        @InjectRepository(StockEntity)
        private readonly stockRepo: Repository<StockEntity>,
    ) { }

    // CREATE
    async create(dto: StockCreateDto): Promise<StockEntity> {
        const existing = await this.stockRepo.findOne({
            where: { nome: dto.nome },
        });

        if (existing) {
            throw new ConflictException(
                `Já existe um item de estoque com o nome "${dto.nome}"`
            );
        }

        const stockItem = this.stockRepo.create({
            nome: dto.nome,
            quantidade: dto.quantidade_kg,
            tipo: dto.tipo,
            descricao: dto.descricao,
            entry_at: dto.entry_at,
        });

        return await this.stockRepo.save(stockItem);
    }


    // READ ALL
    async read(): Promise<StockEntity[]> {
        return await this.stockRepo.find();
    }

    // READ ONE
    async readOne(id: number): Promise<StockEntity> {
        const stockItem = await this.stockRepo.findOne({ where: { id } });
        if (!stockItem) {
            throw new NotFoundException(`Item de estoque com ID ${id} não encontrado`);
        }
        return stockItem;
    }

    // UPDATE
    async update(dto: StockUpdateDto): Promise<StockEntity> {
        const existing = await this.stockRepo.findOne({
            where: { nome: dto.nome },
        });

        if (existing) {
            throw new ConflictException(
                `Já existe um item de estoque com o nome "${dto.nome}"`
            );
        }
        const stockItem = await this.stockRepo.findOne({ where: { id: dto.id } });
        if (!stockItem) {
            throw new NotFoundException(`Item de estoque com ID ${dto.id} não encontrado`);
        }


        Object.assign(stockItem, dto);
        return await this.stockRepo.save(stockItem);
    }

    // DELETE
    async delete(id: number): Promise<void> {
        const result = await this.stockRepo.delete(id);
        if (result.affected === 0) {
            throw new NotFoundException(`Item de estoque com ID ${id} não encontrado`);
        }
    }
}
