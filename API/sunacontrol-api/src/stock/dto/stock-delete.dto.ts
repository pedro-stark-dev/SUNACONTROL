import { IsInt, IsNotEmpty } from "class-validator";

export class StockDeleteDto{
    @IsInt()
    @IsNotEmpty()
    id: number
}