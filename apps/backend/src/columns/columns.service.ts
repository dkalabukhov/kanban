import { ConflictException, ForbiddenException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateColumnDto } from './dto/createColumn.dto.js';
import { GetColumnsDto } from './dto/getColumns.dto.js';
import { UpdateColumnDto } from './dto/updateColumn.dto.js';

@Injectable()
export class ColumnsService {
    constructor(private readonly prismaService: PrismaService) { }

    async createColumn(userId: number, { boardId, columnName }: CreateColumnDto) {
        const board = await this.prismaService.db.orm.public.Board
            .where({ boardId })
            .first()

        if (!board) {
            throw new NotFoundException('Такой доски не существует');
        }

        const user = await this.prismaService.db.orm.public.BoardMember
            .where({ boardId, memberId: userId })
            .include('boardRole')
            .first()

        if (!user) {
            throw new ForbiddenException('Вы не являетесь участником доски')
        }

        const requiredRoles = ["owner", "admin"];

        if (!requiredRoles.includes(user.boardRole.roleName)) {
            throw new ForbiddenException('У вас нет прав на изменение колонки доски')
        }

        const columns = await this.prismaService.db.orm.public.Column
            .where({ boardId })
            .all()

        const position = columns.length > 0
            ? Math.max(...columns.map((column) => column.position)) + 1
            : 0;

        return await this.prismaService.db.orm.public.Column
            .create({ boardId, columnName, position })
    }

    async getColumns(userId: number, { boardId }: GetColumnsDto) {
        const board = await this.prismaService.db.orm.public.Board
            .where({ boardId })
            .first();

        if (!board) {
            throw new NotFoundException('Такая доска не существует');
        }

        const member = await this.prismaService.db.orm.public.BoardMember
            .where({ memberId: userId, boardId })
            .first()

        if (!member) {
            throw new ForbiddenException('Вы не являетесь участником доски')
        }

        return await this.prismaService.db.orm.public.Column
            .where({ boardId })
            .orderBy((column) => column.position.asc())
            .all()
    }

    async updateColumn(userId: number, columnId: number, { columnName }: UpdateColumnDto) {
        const column = await this.prismaService.db.orm.public.Column
            .where({ columnId })
            .first()

        if (!column) {
            throw new NotFoundException('Такой колонки не существует');
        }

        const user = await this.prismaService.db.orm.public.BoardMember
            .where({ memberId: userId, boardId: column.boardId })
            .include('boardRole')
            .first()

        if (!user) {
            throw new ForbiddenException('Вы не являетесь участником доски');
        }

        const requiredRoles = ["owner", "admin"];

        if (!requiredRoles.includes(user.boardRole.roleName)) {
            throw new ForbiddenException('У вас нет прав на изменение колонки')
        }

        const existingColumn = await this.prismaService.db.orm.public.Column
            .where({ boardId: column.boardId, columnName })
            .first();

        if (existingColumn && existingColumn.columnId !== columnId) {
            throw new ConflictException('У доски уже есть колонка с таким именем');
        }

        return await this.prismaService.db.orm.public.Column
            .where({ columnId })
            .update({ columnName })
    }

    async deleteColumn(userId: number, columnId: number) {
        const column = await this.prismaService.db.orm.public.Column
            .where({ columnId })
            .first()

        if (!column) {
            throw new NotFoundException('Такой колонки не существует')
        }

        const boardId = column.boardId;

        const user = await this.prismaService.db.orm.public.BoardMember
            .where({ boardId, memberId: userId })
            .include('boardRole')
            .first()

        if (!user) {
            throw new ForbiddenException('Вы не являетесь участником доски')
        }

        const requiredRoles = ['owner', 'admin'];

        if (!requiredRoles.includes(user.boardRole.roleName)) {
            throw new ForbiddenException('У вас нет прав на изменение колонки')
        }

        await this.prismaService.db.transaction(async (tx) => {
            await tx.orm.public.Column
                .where({ columnId })
                .delete();

            const columns = await tx.orm.public.Column
                .where({ boardId })
                .orderBy((column) => column.position.asc())
                .all();

            for (const currentColumn of columns) {
                if (currentColumn.position > column.position) {
                    await tx.orm.public.Column
                        .where({ columnId: currentColumn.columnId })
                        .update({ position: currentColumn.position - 1 });
                }
            }
        });
    }
}
