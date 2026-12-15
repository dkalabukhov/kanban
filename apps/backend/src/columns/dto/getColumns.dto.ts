import { Type } from "class-transformer";
import { IsInt, IsPositive } from "class-validator";

export class GetColumnsDto {
    @IsPositive()
    @IsInt()
    @Type(() => Number)
    boardId: number
}