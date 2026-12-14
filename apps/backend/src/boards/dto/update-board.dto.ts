import { IsNotEmpty, IsOptional, IsString } from "class-validator";

export class CreateBoardDto {
    @IsOptional()
    @IsString()
    @IsNotEmpty()
    boardName?: string;

    @IsOptional()
    @IsString()
    description?: string;
}