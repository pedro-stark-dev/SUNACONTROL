import { Column, Entity, PrimaryColumn, PrimaryGeneratedColumn } from "typeorm";

@Entity('roles')
export class RolesEntity{
    @PrimaryGeneratedColumn()
    id: number;
    @Column()
    role_name: string;
}