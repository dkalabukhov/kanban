import { Body, Controller, Get, Post, Req, UnauthorizedException, UseGuards } from '@nestjs/common';
import { BoardsService } from './boards.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { CreateBoardDto } from './dto/create-board.dto.js';
import type { Request } from 'express';

@Controller('boards')
export class BoardsController {
  constructor(private readonly boardsService: BoardsService) { }

  @UseGuards(JwtAuthGuard)
  @Post()
  async createBoard(@Req() request: Request, @Body() createBoardDto: CreateBoardDto) {
    if (!request.user) {
      throw new UnauthorizedException();
    }
    const { userId } = request.user;
    return await this.boardsService.createBoard(userId, createBoardDto);
  }

  @UseGuards(JwtAuthGuard)
  @Get()
  async getBoards(@Req() request: Request) {
    if (!request.user) {
      throw new UnauthorizedException();
    }

    return await this.boardsService.getBoards(request.user.userId)
  }
}
