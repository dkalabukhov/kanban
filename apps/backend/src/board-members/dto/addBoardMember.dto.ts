import { Type } from "class-transformer";
import { IsInt, IsPositive } from "class-validator";

export class AddBoardMemberDto {
    @IsInt()
    @IsPositive()
    @Type(() => Number)
    boardId: number

    @IsInt()
    @IsPositive()
    memberId: number
}