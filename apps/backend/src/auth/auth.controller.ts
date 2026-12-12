import { Body, Controller, Get, Post, Req, Res, UnauthorizedException, UseGuards } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto.js';
import type { Request, Response } from 'express';
import { AuthService } from './auth.service.js';
import type { PublicUser } from '../prisma/types.js';
import { LoginDto } from './dto/login.dto.js';
import { JwtAuthGuard } from './guards/jwt-auth.guard.js';
import { UsersService } from '../users/users.service.js';

@Controller('auth')
export class AuthController {
    constructor(
        private readonly authService: AuthService,
        private readonly userService: UsersService
    ) {}

    private setCookie(response: Response, name: string, token: string, age: number = 15 * 60 * 1000) {
        response.cookie(name, token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: age,
            path: '/',
        });
    }

    @Post('register')
    async register(
        @Res({ passthrough: true }) response: Response,
        @Body() registerDto: RegisterDto,
    ): Promise<PublicUser> {
        const { user, accessToken } = await this.authService.register(registerDto);

        this.setCookie(response, 'access_token', accessToken);

        return user;
    }

    @Post('login')
    async login(
        @Res({ passthrough: true }) response: Response,
        @Body() loginDto: LoginDto
    ): Promise<PublicUser> {
        const { user, accessToken } = await this.authService.login(loginDto);

        this.setCookie(response, 'access_token', accessToken);

        return user;
    }

    @Post('logout')
    async logout(@Res({ passthrough: true }) response: Response): Promise<{ message: string }> {
        response.clearCookie('access_token', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            path: '/',
        });

        return { message: 'Вы успешно вышли из системы' };
    }


    @Get('me')
    @UseGuards(JwtAuthGuard)
    async getMe(@Req() request: Request): Promise<PublicUser> {
        if (!request.user?.userId) {
            throw new UnauthorizedException()
        }
        const user = await this.userService.getUserById(request.user.userId);

        if (!user) {
            throw new UnauthorizedException();
        }

        const { passwordHash, ...publicUser } = user;

        return publicUser
    }
}
