import { Type } from "class-transformer";
import { IsInt, IsNotEmpty, IsPositive, IsString } from "class-validator";

export class CreateColumnDto {
    @IsNotEmpty()
    @IsString()
    columnName: string

    @IsPositive()
    @IsInt()
    @Type(() => Number)
    boardId: number
}