import { Type } from "class-transformer";
import { IsInt, IsPositive } from "class-validator";

export class GetCardExecutorsDto {
    @IsPositive()
    @IsInt()
    @Type(() => Number)
    cardId: number;
}