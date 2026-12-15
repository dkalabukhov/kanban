import { ConflictException, ForbiddenException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { AddBoardMemberDto } from './dto/addBoardMember.dto.js';
import { GetBoardMembersDto } from './dto/getBoardMembers.dto.js';
import { UpdateBoardMemberRoleDto } from './dto/updateBoardMemberRole.dto.js';
import { DeleteBoardMemberDto } from './dto/deleteBoardMember.dto.js';
import { BoardMemberWithRole } from '../prisma/types.js';
import { LeaveBoardDto } from './dto/leaveBoard.dto.js';

@Injectable()
export class BoardMembersService {
    constructor(private readonly prismaService: PrismaService) { }

    private checkRights(user: BoardMemberWithRole, targetUser: BoardMemberWithRole): void {
        if (targetUser.boardRole.roleName === 'owner' ||
            (user.boardRole.roleName === 'admin' && targetUser.boardRole.roleName === 'admin')) {
            throw new ForbiddenException('У вас нет прав на управление данным участником');
        }
    }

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
            .include('boardRole')
            .all()
    }

    async updateBoardMemberRole(
        userId: number,
        memberId: number,
        { newRole, boardId }: UpdateBoardMemberRoleDto) {
        const board = await this.prismaService.db.orm.public.Board
            .where({ boardId })
            .first()

        if (!board) {
            throw new NotFoundException('Такой доски не существует');
        }

        const user = await this.prismaService.db.orm.public.BoardMember
            .where({ memberId: userId, boardId })
            .include("boardRole")
            .first()

        if (!user) {
            throw new ForbiddenException('Вы не являетесь участников этой доски');
        }

        const requiredRoles = ['admin', 'owner'];

        if (!requiredRoles.includes(user.boardRole.roleName)) {
            throw new ForbiddenException('У вас нет прав на обновление роли');
        }

        const targetUser = await this.prismaService.db.orm.public.BoardMember
            .where({ memberId, boardId })
            .include('boardRole')
            .first()

        if (!targetUser) {
            throw new NotFoundException('Такого пользователя не существует');
        }

        this.checkRights(user, targetUser);

        if (targetUser.boardRole.roleName === newRole) {
            throw new ConflictException('Пользователь уже имеет данную роль');
        }

        await this.prismaService.db.orm.public.BoardMember
            .where({ memberId, boardId })
            .update({ boardRole: (boardRole) => boardRole.connect({ roleName: newRole }) });

        return await this.prismaService.db.orm.public.BoardMember
            .where({ memberId, boardId })
            .include('boardRole')
            .first();
    }

    async deleteBoardMember(
        userId: number,
        memberId: number,
        { boardId }: DeleteBoardMemberDto) {
        const requiredRoles = ['owner', 'admin'];

        const board = await this.prismaService.db.orm.public.Board
            .where({ boardId })
            .first()

        if (!board) {
            throw new NotFoundException('Такой доски не существует');
        }

        const user = await this.prismaService.db.orm.public.BoardMember
            .where({ memberId: userId, boardId })
            .include('boardRole')
            .first()

        if (!user || !requiredRoles.includes(user.boardRole.roleName)) {
            throw new ForbiddenException('У вас нет прав на удаление участника доски');
        }

        const targetUser = await this.prismaService.db.orm.public.BoardMember
            .where({ memberId, boardId })
            .include('boardRole')
            .first()

        if (!targetUser) {
            throw new NotFoundException('Пользователь не является участником доски');
        }

        this.checkRights(user, targetUser);

        return await this.prismaService.db.orm.public.BoardMember
            .where({ memberId, boardId })
            .delete()
    }

    async leaveBoard(userId: number, { boardId }: LeaveBoardDto) {
        const board = await this.prismaService.db.orm.public.Board
            .where({ boardId })
            .first()

        if (!board) {
            throw new NotFoundException('Такой доски не существует');
        }

        const user = await this.prismaService.db.orm.public.BoardMember
            .where({ memberId: userId, boardId })
            .include('boardRole')
            .first()

        if (!user) {
            throw new NotFoundException('Вы не являетесь участником этой доски');
        }

        if (user.boardRole.roleName === 'owner') {
            throw new ForbiddenException('Владелец доски не может покинуть доску')
        }

        return await this.prismaService.db.orm.public.BoardMember
            .where({ memberId: userId, boardId })
            .delete()
    }
}
