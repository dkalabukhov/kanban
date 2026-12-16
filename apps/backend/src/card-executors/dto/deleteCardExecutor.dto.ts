import { Type } from "class-transformer";
import { IsInt, IsPositive } from "class-validator";

export class DeleteCardExecutorsDto {
    @IsPositive()
    @IsInt()
    @Type(() => Number)
    cardId: number;
}