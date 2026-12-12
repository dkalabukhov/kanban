import { Body, Controller, Post, Res } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto.js';
import type { Response } from 'express';
import { AuthService } from './auth.service.js';
import type { PublicUser } from '../prisma/types.js';
import { LoginDto } from './dto/login.dto.js';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post('register')
    async register(
        @Res({ passthrough: true }) response: Response,
        @Body() registerDto: RegisterDto,
    ): Promise<PublicUser> {
        const { user, accessToken } = await this.authService.register(registerDto);

        response.cookie('access_token', accessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 15 * 60 * 1000,
            path: '/',
        });

        return user;
    }

    @Post('login')
    async login(
        @Res({ passthrough: true }) response: Response,
        @Body() loginDto: LoginDto
    ): Promise<PublicUser> {
        const { user, accessToken } = await this.authService.login(loginDto);

        response.cookie('access_token', accessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 15 * 60 * 1000,
            path: '/',
        });

        return user;
    }

    @Post('logout')
    async logout(@Res() response: Response): Promise<{ message: string }> {
        response.clearCookie('access_token', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            path: '/',
        });

        return { message: 'Вы успешно вышли из системы' };
    }
}
