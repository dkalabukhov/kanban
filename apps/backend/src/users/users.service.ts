import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { User } from '../prisma/types.js';

@Injectable()
export class UsersService {
    constructor(private readonly prisma: PrismaService) { }

    async getUserById(id: number): Promise<User | null> {
        return await this.prisma.db.orm.public.User.where({ userId: id }).first();
    }

    async getUserByEmail(email: string): Promise<User | null> {
        return await this.prisma.db.orm.public.User.where({ email: email }).first();
    }

    async createUser(
        email: string,
        name: string,
        passwordHash: string,
        photo?: string,
    ): Promise<User> {
        return this.prisma.db.orm.public.User.create({
            email,
            name,
            passwordHash,
            ...(photo && { photo }),
            role: (role) => role.connect({ roleName: 'user' }),
        });
    }

    async isUniqueEmail(email: string): Promise<boolean> {
        const user = await this.getUserByEmail(email);
        if (user) {
            return false;
        }

        return true;
    }
}
