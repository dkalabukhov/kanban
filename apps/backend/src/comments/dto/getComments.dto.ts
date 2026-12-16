import { IsInt, IsPositive } from "class-validator";

export class GetCommentsDto {
    @IsPositive()
    @IsInt()
    cardId: number;
}