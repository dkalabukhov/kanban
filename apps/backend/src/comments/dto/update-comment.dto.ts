import { IsString, Matches, MaxLength } from "class-validator";

export class UpdateCommentDto {
    @MaxLength(2000)
    @Matches(/\S/)
    @IsString()
    content: string;
}
