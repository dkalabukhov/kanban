import { IsInt, IsPositive } from "class-validator";
import { Type } from 'class-transformer';

export class LeaveBoardDto {
    @IsInt()
    @IsPositive()
    @Type(() => Number)
    boardId: number
}