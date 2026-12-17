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

  async updateComment(userId: number, commentId: number, { content }: UpdateCommentDto) {
    const comment = await this.prismaService.db.orm.public.Comment
      .where({ commentId })
      .include('card')
      .first()

    if (!comment) {
      throw new NotFoundException('Такого комментария не существует')
    }

    const column = await this.prismaService.db.orm.public.Column
      .where({ columnId: comment.card.columnId })
      .first()

    if (!column) {
      throw new NotFoundException('Проблема с таблицей')
    }

    const user = await this.prismaService.db.orm.public.BoardMember
      .where({ memberId: userId, boardId: column.boardId })
      .first()

    if (!user) {
      throw new ForbiddenException('Вы не являетесь участником доски');
    }

    if (userId !== comment.userId) {
      throw new ForbiddenException('Вы не являетесь автором комментария')
    }

    return await this.prismaService.db.orm.public.Comment
      .where({ commentId })
      .update({ content })
  }

  async deleteComment(userId: number, commentId: number) {
    const comment = await this.prismaService.db.orm.public.Comment
      .where({ commentId })
      .include('card')
      .first()

    if (!comment) {
      throw new NotFoundException('Такого комментария не существует')
    }

    const column = await this.prismaService.db.orm.public.Column
      .where({ columnId: comment.card.columnId })
      .first()

    if (!column) {
      throw new NotFoundException('Проблема с таблицей')
    }

    const user = await this.prismaService.db.orm.public.BoardMember
      .where({ memberId: userId, boardId: column.boardId })
      .include('boardRole')
      .first()

    if (!user) {
      throw new ForbiddenException('Вы не являетесь участником доски');
    }

    if (user.boardRole.roleName === 'member') {
      if (comment.userId !== userId) {
        throw new ForbiddenException('Вы не можете удалять чужие комментарии');
      }
    }

    return await this.prismaService.db.orm.public.Comment
      .where({ commentId })
      .delete()
  }
}
