import { Type } from "class-transformer";
import { IsInt, IsPositive, IsString, Matches, MaxLength } from "class-validator";

export class CreateColumnDto {
    @MaxLength(50)
    @Matches(/\S/)
    @IsString()
    columnName: string

    @IsPositive()
    @IsInt()
    @Type(() => Number)
    boardId: number
}