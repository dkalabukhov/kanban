import { BadRequestException, ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { AssignCardExecutorDto } from './dto/assignCardExecutor.dto.js';

@Injectable()
export class CardExecutorsService {
    constructor(private readonly prismaService: PrismaService) {}

    async assignExecutor(userId: number, { executorId, cardId }: AssignCardExecutorDto) {
        const card = await this.prismaService.db.orm.public.Card
            .where({ cardId })
            .include('column')
            .first()

        if (!card) {
            throw new NotFoundException('Такой карточки не существует')
        }
        
        const user = await this.prismaService.db.orm.public.BoardMember
            .where({ memberId: userId, boardId: card.column.boardId })
            .first()

        if (!user) {
            throw new ForbiddenException('Вы не являетесь участником доски');
        }

        const executor = await this.prismaService.db.orm.public.BoardMember
            .where({ memberId: executorId, boardId: card.column.boardId })
            .first()

        if (!executor) {
            throw new BadRequestException('Пользователь не является участником доски');
        }

        if (await this.prismaService.db.orm.public.CardExecutor
            .where({ cardId, executorId })
            .first()
        ) {
            throw new ConflictException('Пользователь уже назначен исполнителем')
        }

        return await this.prismaService.db.orm.public.CardExecutor
            .create({
                executorId,
                cardId,
            })
    }
}
