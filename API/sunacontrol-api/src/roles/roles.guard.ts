import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { UsersService } from '../users/users.service';
import { ROLES_KEY } from './roles.decorator';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
    private usersService: UsersService
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const requiredRoles = this.reflector.get<string[]>(ROLES_KEY, context.getHandler());
    console.log('Roles requeridas pela rota:', requiredRoles);

    if (!requiredRoles || requiredRoles.length === 0) {
      console.log('Nenhuma role exigida, liberando acesso.');
      return true; 
    }

    const request = context.switchToHttp().getRequest();
    const user = request.user; // Populado pelo JwtStrategy
    console.log('Usuário no request:', user);

    if (!user) {
      console.log('Nenhum usuário encontrado no request, acesso negado.');
      return false;
    }

    // Buscar roles do usuário
    const roles = await this.usersService.getUserRoles(user.userId);
    console.log('Roles do usuário:', roles);

    const roleNames = roles.map(r => r.role_name);
    console.log('Nomes das roles do usuário:', roleNames);

    const hasRole = requiredRoles.some(role => roleNames.includes(role));
    if (!hasRole) {
      console.log('Usuário não possui nenhuma role necessária, acesso negado.');
      throw new ForbiddenException('Você não tem permissão para acessar esta rota');
    }

    console.log('Usuário possui role necessária, acesso permitido.');
    return true;
  }
}
