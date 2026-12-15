import { Type } from 'class-transformer';
import { IsDate, IsOptional, IsString, Matches } from 'class-validator';

export class UpdateCardDto {
  @Matches(/\S/)
  @IsString()
  @IsOptional()
  title?: string;

  @IsString()
  @IsOptional()
  description?: string | null;

  @IsOptional()
  @IsDate()
  @Type(() => Date)
  deadline?: Date | null;
}