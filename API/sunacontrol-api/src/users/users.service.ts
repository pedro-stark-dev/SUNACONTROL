import { Injectable, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

import { User } from './users.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { RolesEntity } from 'src/roles/roles.entity';
import { UserRoleEntity } from 'src/roles/user-role.entity';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private readonly userRepo: Repository<User>,
        @InjectRepository(RolesEntity)
        private readonly roleRepo: Repository<RolesEntity>,
        @InjectRepository(UserRoleEntity)
        private readonly userRoleRepo: Repository<UserRoleEntity>,
    ) { }

    // CREATE
    async create(dto: CreateUserDto): Promise<User> {
        const cpfnumbers = await this.cpfconverter(dto.cpf)
        const exists = await this.findByCpf(cpfnumbers);
        if (exists) {
            throw new ConflictException('CPF Já Registrado');
        }

        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(dto.senha, saltRounds);

        const user = this.userRepo.create({
            ...dto,
            cpf: cpfnumbers,
            senha: hashedPassword,
        });

        return this.userRepo.save(user);
    }

    // READ
    async findAll(): Promise<any[]> {
        const users = await this.userRepo.find({
            select: ['id', 'nome', 'apelido', 'cpf', 'created_at'], // sem senha
            relations: ['userRoles', 'userRoles.role'], // join com UserRole e Role
        });

        // map para organizar o retorno
        return users.map(user => ({
            id: user.id,
            nome: user.nome,
            apelido: user.apelido,
            cpf: user.cpf,
            created_at: user.created_at,
            roles: user.userRoles?.map(ur => ({
                role_id: ur.role.id,
                role_name: ur.role.role_name,
            })) || [],
        }));
    }

    // Buscar um usuário pelo CPF com roles
    async findByCpf(cpf: string): Promise<any | null> {
        const user = await this.userRepo.findOne({
            where: { cpf },
            relations: ['userRoles', 'userRoles.role'],
        });

        if (!user) return null;

        return {
            id: user.id,
            nome: user.nome,
            apelido: user.apelido,
            cpf: user.cpf,
            created_at: user.created_at,
            roles: user.userRoles?.map(ur => ({
                role_id: ur.role.id,
                role_name: ur.role.role_name,
            })) || [],
        };
    }

    // Buscar um usuário pelo ID com roles
    async findById(id: number): Promise<any | null> {
        const user = await this.userRepo.findOne({
            where: { id },
            relations: ['userRoles', 'userRoles.role'],
        });

        if (!user) return null;

        return {
            id: user.id,
            nome: user.nome,
            apelido: user.apelido,
            cpf: user.cpf,
            created_at: user.created_at,
            roles: user.userRoles?.map(ur => ({
                role_id: ur.role.id,
                role_name: ur.role.role_name,
            })) || [],
        };
    }

    // Retorna todas as roles de um usuário
    async getUserRoles(userId: number): Promise<{ role_id: number; role_name: string }[]> {
        const user = await this.userRepo.findOne({
            where: { id: userId },
            relations: ['userRoles', 'userRoles.role'],
        });

        if (!user) return [];

        return user.userRoles.map(ur => ({
            role_id: ur.role.id,
            role_name: ur.role.role_name,
        }));
    }
    async validatePassword(
        plainPassword: string,
        hashedPassword: string,
    ): Promise<boolean> {
        return bcrypt.compare(plainPassword, hashedPassword);
    }
    async cpfconverter(cpf: string): Promise<string> {
        return cpf.replace(/\D/g, '');
    }
}
