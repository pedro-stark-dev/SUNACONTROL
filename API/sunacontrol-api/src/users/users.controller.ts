import { Body, Controller, Delete, Get, Post, Put, UseGuards } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UsersService } from './users.service';
import { User } from './users.entity';
import { JwtAuthGuard } from 'src/auth/jwt/auth-guard';
import { RolesGuard } from 'src/roles/roles.guard';
import { Roles } from 'src/roles/roles.decorator';
import { UpdateUserDto } from './dto/update-user.dto';
import { DeleteUserDTO } from './dto/delete-user.dto';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Roles('ADMIN') 
  @Post()
  async create(@Body() createUserDto: CreateUserDto): Promise<User> {
    return await this.usersService.create(createUserDto);
  }

  @Roles('ADMIN')
  @Get()
  async read(): Promise<User[]> {
    return await this.usersService.findAll();
  }
  @Roles('ADMIN')
  @Put()
  async update(@Body() updateUserDto: UpdateUserDto): Promise<User>{
    console.log("Usuario Alterado:", updateUserDto)
  return await this.usersService.update(updateUserDto)
  }
  @Roles('ADMIN')
  @Delete()
  async delete(@Body() deleteUserDTO: DeleteUserDTO): Promise<User>{
    return await this.usersService.delete(deleteUserDTO)
  }
}
