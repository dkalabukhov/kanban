import { IsInt, IsPositive } from "class-validator";

export class AssignCardExecutorDto {
    @IsPositive()
    @IsInt()
    cardId: number;

    @IsPositive()
    @IsInt()
    executorId: number
}