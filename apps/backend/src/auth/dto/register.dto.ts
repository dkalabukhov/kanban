import {
    IsEmail,
    IsOptional,
    IsString,
    MinLength,
    MaxLength,
} from 'class-validator';

export class RegisterDto {
    @IsEmail()
    email: string;

    @IsString()
    name: string;

    @IsString()
    @MinLength(6)
    @MaxLength(30)
    password: string;

    @IsOptional()
    @IsString()
    photo?: string;
}