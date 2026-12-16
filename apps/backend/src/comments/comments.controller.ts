import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req, UnauthorizedException } from '@nestjs/common';
import { CommentsService } from './comments.service.js';
import { CreateCommentDto } from './dto/create-comment.dto.js';
import { UpdateCommentDto } from './dto/update-comment.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import type { Request } from 'express';

@Controller('comments')
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) { }


  @UseGuards(JwtAuthGuard)
  @Post()
  async createComment(
    @Req() request: Request,
    @Body() createCommentDto: CreateCommentDto,
  ) {
    if (!request.user) {
      throw new UnauthorizedException('Необходима авторизация');
    }

    const { userId } = request.user;

    return await this.commentsService.createComment(userId, createCommentDto);
  }
}
