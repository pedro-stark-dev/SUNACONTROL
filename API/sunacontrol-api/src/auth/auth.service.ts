import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { compare } from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { randomBytes } from 'crypto';

import { User } from '../users/users.entity';
import { AuthEntity } from './auth.entity';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,

    @InjectRepository(AuthEntity)
    private readonly authRepo: Repository<AuthEntity>,

    private readonly jwtService: JwtService,
  ) {}

  // LOGIN
  async login(cpf: string, senha: string) {
    const normalizedCpf = this.normalizeCpf(cpf); // normaliza antes de buscar

    //Buscar usuário pelo CPF + roles
    const user = await this.userRepo.findOne({
      where: { cpf: normalizedCpf },
      relations: ['userRoles', 'userRoles.role'],
    });
    if (!user) throw new UnauthorizedException('CPF ou senha inválidos');

    //Validar senha
    const passwordMatch = await compare(senha, user.senha);
    if (!passwordMatch) throw new UnauthorizedException('CPF ou senha inválidos');

    //Criar payload do JWT
    const payload = {
      sub: user.id,
      nome: user.nome,
      roles: user.userRoles?.map(ur => ur.role.role_name) || [],
    };

    const access_token = this.jwtService.sign(payload, {
      secret: process.env.JWT_SECRET,
      expiresIn: '60m',
    });

    //Criar refresh token seguro
    const refresh_token = this.generateRandomToken();
    const expires_at = new Date();
    expires_at.setDate(expires_at.getDate() + 7);

    //Salvar refresh token no banco
    await this.authRepo.save(
      this.authRepo.create({
        user,
        token: refresh_token,
        expires_at,
        revoked: false,
      }),
    );

    //Retornar tokens e dados do usuário
    return {
      access_token,
      refresh_token,
      user: {
        id: user.id,
        nome: user.nome,
        cpf: normalizedCpf,
        roles: user.userRoles?.map(ur => ur.role.role_name) || [],
      },
    };
  }

  // LOGOUT / revogar refresh token
  async revokeToken(refreshToken: string) {
    const token = await this.authRepo.findOne({ where: { token: refreshToken } });
    if (token) {
      token.revoked = true;
      await this.authRepo.save(token);
    }
  }

  // Gera refresh token criptograficamente seguro
  private generateRandomToken(): string {
    return randomBytes(32).toString('hex');
  }

  // Normaliza CPF: remove tudo que não for número
  private normalizeCpf(cpf: string): string {
    return cpf.replace(/\D/g, '');
  }
}

