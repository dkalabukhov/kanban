import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateCardDto } from './dto/createCard.dto.js';
import { GetColumnCardsDto } from './dto/getColumnCards.dto.js';

@Injectable()
export class CardsService {
    constructor(private readonly prismaService: PrismaService) { }

    async createCard(userId: number, { title, columnId, description, deadline }: CreateCardDto) {
        const column = await this.prismaService.db.orm.public.Column
            .where({ columnId })
            .first()

        if (!column) {
            throw new NotFoundException('Такой колонки не существует')
        }

        const user = await this.prismaService.db.orm.public.BoardMember
            .where({ memberId: userId, boardId: column.boardId })
            .first()

        if (!user) {
            throw new ForbiddenException('Вы не являетесь участником доски')
        }

        const cards = await this.prismaService.db.orm.public.Card
            .where({ columnId })
            .all()

        const position = cards.length > 0
            ? Math.max(...cards.map((card) => card.position)) + 1
            : 0

        return await this.prismaService.db.orm.public.Card
            .create({
                title,
                columnId,
                description: description ?? null,
                deadline: deadline ?? null,
                position
            })
    }

    async getColumnCards(userId: number, { columnId }: GetColumnCardsDto) {
        const column = await this.prismaService.db.orm.public.Column
            .where({ columnId })
            .first()

        if (!column) {
            throw new NotFoundException('Такой колонки не существует')
        }

        const user = await this.prismaService.db.orm.public.BoardMember
            .where({ memberId: userId, boardId: column.boardId })
            .first()

        if (!user) {
            throw new ForbiddenException('Вы не являетесь участником доски')
        }

        return this.prismaService.db.orm.public.Card
            .where({ columnId })
            .orderBy((card) => card.position.asc())
            .all();
    }

    async getCardById(userId: number, cardId: number) {
        const card = await this.prismaService.db.orm.public.Card
            .where({ cardId })
            .include('column')
            .first()

        if (!card) {
            throw new NotFoundException('Такой карточки не существует')
        }

        const user = await this.prismaService.db.orm.public.BoardMember
            .where({ memberId: userId, boardId: card.column.boardId})
            .first()

        if (!user) {
            throw new ForbiddenException('Вы не являетесь участником доски')
        }

        return card;
    }
}
