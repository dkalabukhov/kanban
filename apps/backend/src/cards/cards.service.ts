import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateCardDto } from './dto/createCard.dto.js';
import { GetColumnCardsDto } from './dto/getColumnCards.dto.js';
import { UpdateCardDto } from './dto/updateCard.dto.js';
import { MoveCardDto } from './dto/moveCard.dto.js';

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
            .where({ memberId: userId, boardId: card.column.boardId })
            .first()

        if (!user) {
            throw new ForbiddenException('Вы не являетесь участником доски')
        }

        return card;
    }

    async updateCard(userId: number, cardId: number, updateCardDto: UpdateCardDto) {
        const card = await this.prismaService.db.orm.public.Card
            .where({ cardId })
            .include('column')
            .first()

        if (!card) {
            throw new NotFoundException('Такой карточки не существует')
        }

        const user = await this.prismaService.db.orm.public.BoardMember
            .where({ memberId: userId, boardId: card.column.boardId })
            .first();

        if (!user) {
            throw new ForbiddenException('Вы не являетесь участником доски');
        }

        const keys = Object.keys(updateCardDto)
        const entries = Object.entries(updateCardDto)

        if (keys.length === 0) {
            throw new BadRequestException('Нет полей для обновления')
        }

        const updateObj: Record<string, any> = {}

        for (const [key, value] of entries) {
            if (value !== undefined) {
                if (key === 'title' && value === null) {
                    throw new BadRequestException('Поле title не может быть пустым')
                }
                updateObj[key] = value
            }
        }

        if (Object.keys(updateObj).length === 0) {
            throw new BadRequestException('Нет полей для обновления');
        }

        return await this.prismaService.db.orm.public.Card
            .where({ cardId })
            .update({ ...updateObj });
    }

    async deleteCard(userId: number, cardId: number) {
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
            throw new ForbiddenException('Вы не являетесь участником доски')
        }

        await this.prismaService.db.transaction(async (tx) => {
            await tx.orm.public.Card
                .where({ cardId })
                .delete();

            const cards = await tx.orm.public.Card
                .where({ columnId: card.column.columnId })
                .orderBy((card) => card.position.asc())
                .all();

            for (const currentCard of cards) {
                if (currentCard.position > card.position) {
                    await tx.orm.public.Card
                        .where({ cardId: currentCard.cardId })
                        .update({ position: currentCard.position - 1 });
                }
            }
        });
    }

    async moveCard(userId: number, cardId: number, { targetColumnId }: MoveCardDto) {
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
            throw new ForbiddenException('Вы не являетесь участником доски')
        }

        if (card.column.columnId === targetColumnId) {
            return card;
        }

        const targetColumn = await this.prismaService.db.orm.public.Column
            .where({ columnId: targetColumnId })
            .first()

        if (!targetColumn) {
            throw new BadRequestException('У доски нет перданной колонки');
        }

        if (card.column.boardId !== targetColumn.boardId) {
            throw new BadRequestException(
                'Нельзя перемещать карточку между разными досками'
            );
        }

        return await this.prismaService.db.transaction(async (tx) => {
            const targetColumnCards = await tx.orm.public.Card
                .where({ columnId: targetColumnId })
                .all()

            const position = targetColumnCards.length > 0
                ? Math.max(...targetColumnCards.map((card) => card.position)) + 1
                : 0

            const updatedCard = await tx.orm.public.Card
                .where({ cardId })
                .update({
                    columnId: targetColumnId,
                    position
                });

            const cards = await tx.orm.public.Card
                .where({ columnId: card.column.columnId })
                .orderBy((card) => card.position.asc())
                .all();

            for (const currentCard of cards) {
                if (currentCard.position > card.position) {
                    await tx.orm.public.Card
                        .where({ cardId: currentCard.cardId })
                        .update({ position: currentCard.position - 1 });
                }
            }

            return updatedCard;
        });
    }
}
