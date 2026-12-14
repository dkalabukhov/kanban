import { IsNotEmpty, IsOptional, IsString } from "class-validator";

export class CreateBoardDto {
    @IsString()
    @IsNotEmpty()
    boardName: string;

    @IsOptional()
    @IsString()
    description?: string;
}