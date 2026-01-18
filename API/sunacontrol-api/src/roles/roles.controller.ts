import { Body, Controller, Get, Post } from '@nestjs/common';
import { RolesService } from './roles.service';
import { CreateRoleDto } from './dto/create-role.dto';
import { CreateUserRoleDto } from './dto/create-user-role.dto';

@Controller('roles')
export class RolesController {
  constructor(private readonly rolesService: RolesService) {}

  @Post()
  async create(@Body() createRoleDto: CreateRoleDto): Promise<CreateRoleDto> {
    await this.rolesService.create(createRoleDto);
    return createRoleDto;
  }

  @Post('/set')
  async setuserrole(@Body() createUserRoleDto: CreateUserRoleDto): Promise<CreateUserRoleDto> {
    await this.rolesService.setUserRole(createUserRoleDto);
    return createUserRoleDto;
  }

  @Get()
  async read() {
    return await this.rolesService.findAll();
  }
}
