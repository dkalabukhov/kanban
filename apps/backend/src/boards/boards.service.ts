import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateBoardDto } from './dto/create-board.dto.js';

@Injectable()
export class BoardsService {
    constructor(private readonly prismaService: PrismaService) {}

    async createBoard(userId: number, { boardName, description}: CreateBoardDto) {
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
                boardRole: (boardRole) => boardRole.connect({ roleName: 'owner'})
            })
            
            return board;
        })
    }
}
