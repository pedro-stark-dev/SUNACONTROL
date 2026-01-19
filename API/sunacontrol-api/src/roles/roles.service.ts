import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RolesEntity } from './roles.entity';
import { UserRoleEntity } from './user-role.entity';
import { User } from '../users/users.entity';
import { CreateRoleDto } from './dto/create-role.dto';
import { CreateUserRoleDto } from './dto/create-user-role.dto';
import { UpdateUserRoleDto } from './dto/update-user-role.dto';

@Injectable()
export class RolesService {
  constructor(
    @InjectRepository(RolesEntity)
    private readonly rolesRepo: Repository<RolesEntity>,

    @InjectRepository(UserRoleEntity)
    private readonly userRoleRepo: Repository<UserRoleEntity>,

    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) { }

  // Criar nova role
  async create(dto: CreateRoleDto): Promise<RolesEntity> {
    const exists = await this.rolesRepo.findOne({ where: { role_name: dto.role_name } });
    if (exists) throw new ConflictException('Role already exists');

    const role = this.rolesRepo.create({ role_name: dto.role_name });
    return this.rolesRepo.save(role);
  }

  // Listar todas as roles
  async findAll(): Promise<RolesEntity[]> {
    return this.rolesRepo.find();
  }

  // Atribuir role a usuário
  async setUserRole(dto: CreateUserRoleDto): Promise<UserRoleEntity> {
    const user = await this.userRepo.findOne({ where: { id: dto.user_id } });
    if (!user) throw new NotFoundException('Usuário não existe');

    const role = await this.rolesRepo.findOne({ where: { id: dto.role_id } });
    if (!role) throw new NotFoundException('Role não existe');

    const exists = await this.userRoleRepo.findOne({
      where: { user: { id: user.id }, role: { id: role.id } },
      relations: ['user', 'role'],
    });
    if (exists) throw new ConflictException('Usuário já possui essa role');

    const userRole = this.userRoleRepo.create({ user, role });
    return this.userRoleRepo.save(userRole);
  }

  // Remover role de usuário
  async removeUserRole(userId: number, roleId: number): Promise<void> {
    const userRole = await this.userRoleRepo.findOne({
      where: { user: { id: userId }, role: { id: roleId } },
      relations: ['user', 'role'],
    });
    if (!userRole) throw new NotFoundException('Associação não encontrada');

    await this.userRoleRepo.remove(userRole);
  }

  // Retornar todas as roles de um usuário
  async getUserRoles(userId: number): Promise<{ role_id: number; role_name: string }[]> {
    const user = await this.userRepo.findOne({
      where: { id: userId },
      relations: ['userRoles', 'userRoles.role'],
    });
    if (!user) throw new NotFoundException('Usuário não encontrado');

    return user.userRoles.map(ur => ({
      role_id: ur.role.id,
      role_name: ur.role.role_name,
    }));
  }
  async update(updateUserRoleDto: UpdateUserRoleDto): Promise<UserRoleEntity> {
    const user = await this.userRepo.findOne({
      where: { id: updateUserRoleDto.user_id },
    });
    if (!user) throw new NotFoundException('Usuário não existe');

    const role = await this.rolesRepo.findOne({
      where: { id: updateUserRoleDto.role_id },
    });
    if (!role) throw new NotFoundException('Role não existe');

    const userRole = await this.userRoleRepo.findOne({
      where: { user: { id: user.id } },
      relations: ['user'],
    });

    if (!userRole) {
      // se não existir, cria
      const newUserRole = this.userRoleRepo.create({ user, role });
      return this.userRoleRepo.save(newUserRole);
    }

    // se existir, atualiza
    userRole.role = role;
    return this.userRoleRepo.save(userRole);
  }

}
