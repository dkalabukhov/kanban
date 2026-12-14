import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateBoardDto } from './dto/create-board.dto.js';
import { UpdateBoardDto } from './dto/update-board.dto.js';

@Injectable()
export class BoardsService {
    constructor(private readonly prismaService: PrismaService) { }

    async createBoard(userId: number, { boardName, description }: CreateBoardDto) {
        return await this.prismaService.db.transaction(async (tx) => {
            const board = await tx.orm.public.Board.create({
                boardName,
                description,
                ownerId: userId
            });

            const { boardId } = board

            await tx.orm.public.BoardMember.create({
                boardId,
                memberId: userId,
                boardRole: (boardRole) => boardRole.connect({ roleName: 'owner' })
            })

            return board;
        })
    }

    async getBoards(userId: number) {
        const memberAndBoards = await this.prismaService.db.orm.public.BoardMember
            .where({ memberId: userId })
            .all()

        const boardsIds = memberAndBoards.map((relation) => relation.boardId);

        return await this.prismaService.db.orm.public.Board
            .where((board) => board.boardId.in(boardsIds))
            .all()
    }

    async getBoardById(userId: number, boardId: number) {
        const board = await this.prismaService.db.orm.public.Board
            .where({ boardId })
            .first()

        if (!board) {
            throw new NotFoundException('Такой доски не существует')
        }

        if (!(await this.prismaService.db.orm.public.BoardMember
            .where({ boardId, memberId: userId })
            .first()
        )) {
            throw new ForbiddenException('У вас нет доступа к этой доске');
        }

        return board;
    }

    async updateBoard(
        userId: number,
        boardId: number,
        updateBoardDto: UpdateBoardDto
    ) {
        const rolesAllowedToUpdate = ['owner', 'admin'];

        if (!Object.values(updateBoardDto).some((value) => value !== undefined)) {
            throw new BadRequestException('Необходимо передать хотя бы одно поле');
        }

        if (Object.values(updateBoardDto).some((value) => value === null)) {
            throw new BadRequestException('Значение не может быть равно null');
        }

        const board = await this.prismaService.db.orm.public.Board
            .where({ boardId })
            .first()

        if (!board) {
            throw new NotFoundException('Такой доски не существует');
        }

        const member = await this.prismaService.db.orm.public.BoardMember
            .where({ memberId: userId, boardId })
            .first()

        if (!member) {
            throw new ForbiddenException('Вы не являетесь участником доски')
        }

        const userBoardRoleId = member.boardRoleId

        const userBoardRole = await this.prismaService.db.orm.public.BoardRole
            .where({ roleId: userBoardRoleId })
            .first()

        if (!userBoardRole) {
            throw new ForbiddenException('У вас нет прав для редактирования доски')
        }

        if (!rolesAllowedToUpdate.includes(userBoardRole.roleName)) {
            throw new ForbiddenException('У вас нет прав для редактирования доски')
        }

        return await this.prismaService.db.orm.public.Board
            .where({ boardId })
            .update(updateBoardDto)
    }

    async deleteBoard(userId: number, boardId: number) {
        const board = await this.prismaService.db.orm.public.Board
            .where({ boardId })
            .first()

        if (!board) {
            throw new NotFoundException('Такой доски не существует');
        }

        const boardMember = await this.prismaService.db.orm.public.BoardMember
            .where({ boardId, memberId: userId })
            .include('boardRole')
            .first()
        
        if (boardMember?.boardRole.roleName !== 'owner') {
            throw new ForbiddenException('У вас недостаточно прав для удаления доски')
        }

        await this.prismaService.db.orm.public.Board
            .where({ boardId })
            .delete()
    }
}
