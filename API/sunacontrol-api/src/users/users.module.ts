import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { User } from './users.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersController } from './users.controller';
import { RolesEntity } from 'src/roles/roles.entity';
import { UserRoleEntity } from 'src/roles/user-role.entity';
import { RolesService } from 'src/roles/roles.service';

@Module({
  imports: [TypeOrmModule.forFeature([User,RolesEntity,UserRoleEntity])],
  providers: [UsersService, RolesService],
  exports: [UsersService],
  controllers: [UsersController]
})
export class UsersModule {}
