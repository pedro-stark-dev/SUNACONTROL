import { Module } from '@nestjs/common';
import { RolesService } from './roles.service';
import { RolesController } from './roles.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RolesEntity } from './roles.entity';
import { UserRoleEntity } from './user-role.entity';
import { User } from 'src/users/users.entity';

@Module({
  imports: [TypeOrmModule.forFeature([RolesEntity, UserRoleEntity, User])],
  providers: [RolesService],
  controllers: [RolesController]
})
export class RolesModule {}
