import { Body, Controller, Delete, Get, HttpCode, HttpStatus, NotFoundException, Param, ParseIntPipe, Patch, Post, Req, UnauthorizedException, UseGuards } from '@nestjs/common';
import { BoardsService } from './boards.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { CreateBoardDto } from './dto/create-board.dto.js';
import type { Request } from 'express';
import { UpdateBoardDto } from './dto/update-board.dto.js';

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

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  async getBoardById(@Req() request: Request, @Param('id', ParseIntPipe) id: number) {
    if (!request.user) {
      throw new UnauthorizedException();
    }

    const { userId } = request.user

    return await this.boardsService.getBoardById(userId, id);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  async updateBoard(
    @Req() request: Request,
    @Param('id', ParseIntPipe) id: number,
    @Body() updateBoardDto: UpdateBoardDto) {
    if (!request.user) {
      throw new UnauthorizedException();
    }

    const { userId } = request.user

    return await this.boardsService.updateBoard(userId, id, updateBoardDto);
  }

  @HttpCode(HttpStatus.NO_CONTENT)
  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async deleteBoard(
    @Req() request: Request,
    @Param('id', ParseIntPipe) id: number,
  ) {
    if (!request.user) {
      throw new UnauthorizedException();
    }

    const { userId } = request.user

    await this.boardsService.deleteBoard(userId, id);
  }
}
