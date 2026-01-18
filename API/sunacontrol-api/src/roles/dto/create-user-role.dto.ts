import { IsNotEmpty, IsNumber } from "class-validator";

export class CreateUserRoleDto{
    @IsNumber()
    @IsNotEmpty()
    role_id: number;
    @IsNumber()
    @IsNotEmpty()
    user_id: number;
}