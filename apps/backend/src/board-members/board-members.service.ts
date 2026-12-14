import { ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { AddBoardMemberDto } from './dto/addBoardMemberDto.js';
import { GetBoardMembersDto } from './dto/getBoardMembersDto.js';

@Injectable()
export class BoardMembersService {
    constructor(private readonly prismaService: PrismaService) { }

    async addMember(userId: number, { boardId, memberId }: AddBoardMemberDto) {
        const roles = ['admin', 'owner'];

        const board = await this.prismaService.db.orm.public.Board
            .where({ boardId })
            .first()

        if (!board) {
            throw new NotFoundException('Такой доски не существует');
        }

        if (userId === memberId) {
            throw new ConflictException('Вы не можете добавить самого себя')
        }

        const sender = await this.prismaService.db.orm.public.BoardMember
            .where({ memberId: userId, boardId })
            .include('boardRole')
            .first()

        if (!sender || !roles.includes(sender.boardRole.roleName)) {
            throw new ForbiddenException('У вас нет прав для приглашения новых участников')
        }

        const user = await this.prismaService.db.orm.public.User
            .where({ userId: memberId })
            .first()

        if (!user) {
            throw new NotFoundException('Такого пользователя не существует');
        }


        const existingMember = await this.prismaService.db.orm.public.BoardMember
            .where({ boardId, memberId })
            .first();

        if (existingMember) {
            throw new ConflictException('Пользователь уже добавлен в доску');
        }

        return await this.prismaService.db.orm.public.BoardMember.create({
            boardId,
            memberId,
            boardRole: (boardRole) => boardRole.connect({ roleName: 'member' })
        });
    }

    async getBoardMembers(userId: number, { boardId }: GetBoardMembersDto) {
        const board = await this.prismaService.db.orm.public.Board
            .where({ boardId })
            .first()

        if (!board) {
            throw new NotFoundException('Такой доски не существует');
        }

        const user = await this.prismaService.db.orm.public.BoardMember
            .where({ memberId: userId, boardId })
            .first()

        if (!user) {
            throw new ForbiddenException('У вас нет прав на просмотр участников доски')
        }

        return await this.prismaService.db.orm.public.BoardMember
            .where({ boardId })
            .include('member', (member) => member.select('userId', 'name', 'email', 'photo'))
            .all()
    }
}
