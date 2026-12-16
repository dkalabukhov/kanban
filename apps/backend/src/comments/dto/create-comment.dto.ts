import { IsInt, IsPositive, IsString, Matches, MaxLength } from "class-validator";

export class CreateCommentDto {
    @IsPositive()
    @IsInt()
    cardId: number;

    @MaxLength(2000)
    @Matches(/\S/)
    @IsString()
    content: string;
}
