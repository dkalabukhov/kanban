import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';
import * as argon2 from 'argon2';
import { JwtService } from '@nestjs/jwt';
import type { PublicUser } from '../prisma/types.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';


@Injectable()
export class AuthService {
    constructor(
        private readonly userService: UsersService,
        private readonly jwtService: JwtService) { }

    async register({ email, name, password, photo }: RegisterDto): Promise<{ user: PublicUser, accessToken: string }> {
        if (!(await this.userService.isUniqueEmail(email))) {
            throw new ConflictException({
                statusCode: 409,
                code: 'EMAIL_ALREADY_EXISTS',
                message: 'Пользователь с таким email уже существует',
                field: 'email',
            });
        }

        const hash = await argon2.hash(password, {
            type: argon2.argon2id,
        });

        let user;

        try {
            user = await this.userService.createUser(email, name, hash, photo);
        } catch (err) {
            throw new ConflictException({
                statusCode: 409,
                code: 'EMAIL_ALREADY_EXISTS',
                message: 'Пользователь с таким email уже существует',
                field: 'email',
            });
        }

        const accessToken = await this.jwtService.signAsync({
            sub: user.userId,
            email: user.email,
        });

        const { passwordHash, ...publicUser } = user;
        return { user: publicUser, accessToken };
    }

    async login({ email, password }: LoginDto): Promise<{ user: PublicUser; accessToken: string }> {
        const user = await this.userService.getUserByEmail(email);

        if (!user || !(await argon2.verify(user.passwordHash, password))) {
            throw new UnauthorizedException('Неверный email или пароль')
        }

        const accessToken = await this.jwtService.signAsync({
            sub: user.userId,
            email: user.email,
        });

        const { passwordHash, ...publicUser } = user;

        return { user: publicUser, accessToken };
    }
}
