import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateCommentDto } from './dto/create-comment.dto.js';
import { UpdateCommentDto } from './dto/update-comment.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { GetCommentsDto } from './dto/getComments.dto.js';

@Injectable()
export class CommentsService {
  constructor(private readonly prismaService: PrismaService) { }

  async createComment(userId: number, { cardId, content }: CreateCommentDto) {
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

    return await this.prismaService.db.orm.public.Comment
      .create({
        userId,
        content,
        cardId
      });
  }

  async getComments(userId: number, { cardId }: GetCommentsDto) {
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

    return await this.prismaService.db.orm.public.Comment
        .where({ cardId })
        .include('user', (user) => user.select('userId', 'name', 'email', 'photo'))
        .orderBy((fields) => fields.createdAt.asc())
        .all()
  }
}
