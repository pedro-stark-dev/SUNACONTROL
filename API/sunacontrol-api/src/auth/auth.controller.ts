import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthDto } from './dto/auth.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(@Body() authDto: AuthDto) {
    const { cpf, senha } = authDto;
    // Chama o AuthService e retorna os tokens
    return await this.authService.login(cpf, senha);
  }
}
