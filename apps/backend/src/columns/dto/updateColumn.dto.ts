import { IsString, Matches, MaxLength } from "class-validator";

export class UpdateColumnDto {
    @MaxLength(50)
    @Matches(/\S/)
    @IsString()
    columnName: string
}