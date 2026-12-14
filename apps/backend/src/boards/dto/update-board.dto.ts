import { IsNotEmpty, IsOptional, IsString } from "class-validator";

export class UpdateBoardDto {
    @IsOptional()
    @IsString()
    @IsNotEmpty()
    boardName?: string;

    @IsOptional()
    @IsString()
    description?: string;
}