import { IsNotEmpty, IsString } from "class-validator";

export class AuthDto{
    @IsString()
    @IsNotEmpty()
    cpf: string;
    @IsString()
    @IsNotEmpty()
    senha: string;
}