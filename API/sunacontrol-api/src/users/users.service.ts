import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

import { User } from './users.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { RolesEntity } from 'src/roles/roles.entity';
import { UserRoleEntity } from 'src/roles/user-role.entity';
import { UpdateUserDto } from './dto/update-user.dto';
import { RolesService } from 'src/roles/roles.service';
import { DeleteUserDTO } from './dto/delete-user.dto';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private readonly userRepo: Repository<User>,
        @InjectRepository(RolesEntity)
        private readonly roleRepo: Repository<RolesEntity>,
        @InjectRepository(UserRoleEntity)
        private readonly userRoleRepo: Repository<UserRoleEntity>,
        private readonly rolesService: RolesService,
    ) { }

    // CREATE
    async create(dto: CreateUserDto): Promise<User> {
        const cpfnumbers = await this.cpfconverter(dto.cpf)

        const exists = await this.findByCpf(cpfnumbers)
        if (exists) {
            throw new ConflictException('CPF Já Registrado')
        }

        const hashedPassword = await bcrypt.hash(dto.senha, 10)

        const user = this.userRepo.create({
            nome: dto.nome,
            apelido: dto.apelido,
            cpf: cpfnumbers,
            senha: hashedPassword,
        })

        const savedUser = await this.userRepo.save(user)

        await this.rolesService.setUserRole({
            user_id: savedUser.id,
            role_id: dto.role,
        })

        return savedUser
    }

    // READ
    async findAll(): Promise<any[]> {
        const users = await this.userRepo.find({
            select: ['id', 'nome', 'apelido', 'cpf', 'created_at'], // sem senha
            relations: ['userRoles', 'userRoles.role'], // join com UserRole e Role
        });


        return users.map(user => ({
            id: user.id,
            nome: user.nome,
            apelido: user.apelido,
            cpf: user.cpf,
            created_at: user.created_at,
            roles: user.userRoles?.map(userroles => ({
                role_id: userroles.role.id,
                role_name: userroles.role.role_name,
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
            roles: user.userRoles?.map(userroles => ({
                role_id: userroles.role.id,
                role_name: userroles.role.role_name,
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
            roles: user.userRoles?.map(userroles => ({
                role_id: userroles.role.id,
                role_name: userroles.role.role_name,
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

        return user.userRoles.map(userroles => ({
            role_id: userroles.role.id,
            role_name: userroles.role.role_name,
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

    async update(dto: UpdateUserDto): Promise<User> {
        const user = await this.userRepo.findOne({
            where: { id: dto.id },
        });
        const userrole = await this.userRoleRepo.findOne({
            where: { user: { id: dto.id } }
        })
        if (!user) {
            throw new NotFoundException('Usuário não encontrado');
        }

        // CPF
        if (dto.cpf) {
            const cpfNumbers = await this.cpfconverter(dto.cpf);

            const cpfExists = await this.userRepo.findOne({
                where: { cpf: cpfNumbers },
            });

            if (cpfExists && cpfExists.id !== user.id) {
                throw new ConflictException('CPF já registrado');
            }

            user.cpf = cpfNumbers;
        }

        // Senha
        if (dto.senha) {
            user.senha = await bcrypt.hash(dto.senha, 10);
        }

        // Campos simples
        if (dto.nome !== undefined) user.nome = dto.nome;
        if (dto.apelido !== undefined) user.apelido = dto.apelido;

        if (dto.role) {
            await this.rolesService.update({
                user_id: user.id,
                role_id: dto.role,
            });
        }

        return this.userRepo.save(user);
    }
    async delete(dto: DeleteUserDTO): Promise<User> {
    const user = await this.userRepo.findOne({
        where: { id: dto.id },
    });

    if (!user) {
        throw new NotFoundException('Usuário não encontrado');
    }

    // Remove vínculos de roles
    await this.userRoleRepo.delete({
        user: { id: user.id }
    });

    // Remove usuário
    await this.userRepo.remove(user);

    return user;
}

}
