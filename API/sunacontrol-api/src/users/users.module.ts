import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { User } from './users.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersController } from './users.controller';
import { RolesEntity } from 'src/roles/roles.entity';
import { UserRoleEntity } from 'src/roles/user-role.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User,RolesEntity,UserRoleEntity])],
  providers: [UsersService],
  exports: [UsersService],
  controllers: [UsersController]
})
export class UsersModule {}
