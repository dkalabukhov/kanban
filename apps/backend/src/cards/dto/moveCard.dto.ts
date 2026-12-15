import { IsInt, IsPositive } from "class-validator";

export class MoveCardDto {
    @IsPositive()
    @IsInt()
    targetColumnId: number
}