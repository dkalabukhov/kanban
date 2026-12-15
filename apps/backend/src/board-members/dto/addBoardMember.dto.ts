import { IsInt, IsPositive } from "class-validator";

export class AddBoardMemberDto {
    @IsInt()
    @IsPositive()
    boardId: number

    @IsInt()
    @IsPositive()
    memberId: number
}