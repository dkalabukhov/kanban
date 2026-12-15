import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateColumnDto } from './dto/createColumn.dto.js';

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

        const position =  columns.length > 0 
            ? Math.max(...columns.map((column) => column.position)) + 1
            : 0;

        return await this.prismaService.db.orm.public.Column
            .create({ boardId, columnName, position })
    }
}
