import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";

@Entity('stock')
export class StockEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'varchar', length: 255 })
    nome: string;

    @Column({ type: 'decimal', precision: 10, scale: 2 })
    quantidade: number;

    @Column({ type: 'varchar', length: 50, nullable: true })
    tipo: string;

    @Column({ type: 'text', nullable: true })
    descricao: string;

    @Column({ type: 'date' })
    entry_at: string;

    @UpdateDateColumn({ type: 'timestamp' })
    updated_at: Date;
}
