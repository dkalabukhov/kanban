import { Type } from "class-transformer";
import { IsInt, IsPositive } from "class-validator";

export class GetColumnCardsDto {
    @IsPositive()
    @IsInt()
    @Type(() => Number)
    columnId: number;
}