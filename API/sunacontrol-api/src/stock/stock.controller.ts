import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards, ParseIntPipe } from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt/auth-guard';
import { Roles } from 'src/roles/roles.decorator';
import { RolesGuard } from 'src/roles/roles.guard';
import { StockService } from './stock.service';
import { StockCreateDto } from './dto/stock-create.dto';
import { StockUpdateDto } from './dto/stock-update.dto';
import { StockEntity } from './entities/stock.entity';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('stock')
export class StockController {
    constructor(private readonly stockService: StockService) {}

    @Roles('ADMIN')
    @Post()
    async create(@Body() dto: StockCreateDto): Promise<StockEntity> {
        return await this.stockService.create(dto);
    }

    @Roles('ADMIN')
    @Get()
    async read(): Promise<StockEntity[]> {
        return await this.stockService.read();
    }

    @Roles('ADMIN')
    @Get(':id')
    async readOne(@Param('id', ParseIntPipe) id: number): Promise<StockEntity> {
        return await this.stockService.readOne(id);
    }

    @Roles('ADMIN')
    @Put()
    async update(@Body() dto: StockUpdateDto): Promise<StockEntity> {
        return await this.stockService.update(dto);
    }

    @Roles('ADMIN')
    @Delete(':id')
    async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
        return await this.stockService.delete(id);
    }
}
