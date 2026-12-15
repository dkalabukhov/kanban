import { Type } from "class-transformer";
import { IsDate, IsInt, IsOptional, IsPositive, IsString, Matches } from "class-validator";

export class CreateCardDto {
    @Matches(/\S/)
    @IsString()
    title: string;

    @IsPositive()
    @IsInt()
    columnId: number;

    @IsString()
    @IsOptional()
    description?: string;

    @IsOptional()
    @Type(() => Date)
    @IsDate()
    deadline?: Date;
}