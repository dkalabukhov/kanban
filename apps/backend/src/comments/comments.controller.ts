import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req, UnauthorizedException, Query, ParseIntPipe } from '@nestjs/common';
import { CommentsService } from './comments.service.js';
import { CreateCommentDto } from './dto/create-comment.dto.js';
import { UpdateCommentDto } from './dto/update-comment.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import type { Request } from 'express';
import { GetCommentsDto } from './dto/getComments.dto.js';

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

  @UseGuards(JwtAuthGuard)
  @Get()
  async getComments(
    @Req() request: Request,
    @Query() getCommentsDto: GetCommentsDto,
  ) {
    if (!request.user) {
      throw new UnauthorizedException('Необходима авторизация');
    }

    const { userId } = request.user;

    return await this.commentsService.getComments(userId, getCommentsDto)
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  async updateComment(
    @Req() request: Request,
    @Param('id', ParseIntPipe) commentId: number,
    @Body() updateCommentDto: UpdateCommentDto,
  ) {
    if (!request.user) {
      throw new UnauthorizedException('Необходима авторизация');
    }

    const { userId } = request.user;

    return await this.commentsService.updateComment(userId, commentId, updateCommentDto);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(":id")
  async deleteComment(
    @Req() request: Request,
    @Param('id', ParseIntPipe) commentId: number,
  ) {
    if (!request.user) {
      throw new UnauthorizedException('Необходима авторизация');
    }

    const { userId } = request.user;

    return await this.commentsService.deleteComment(userId, commentId);
  }
}
