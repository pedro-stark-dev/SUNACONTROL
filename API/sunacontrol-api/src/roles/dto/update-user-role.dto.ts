import { IsNotEmpty, IsNumber } from "class-validator";

export class UpdateUserRoleDto{
    @IsNumber()
    @IsNotEmpty()
    role_id: number;
    @IsNumber()
    @IsNotEmpty()
    user_id: number;
}