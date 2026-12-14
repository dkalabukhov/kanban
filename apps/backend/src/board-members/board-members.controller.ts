import { Body, Controller, Get, Post, Query, Req, UnauthorizedException, UseGuards } from '@nestjs/common';
import { BoardMembersService } from './board-members.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { AddBoardMemberDto } from './dto/addBoardMemberDto.js';
import type { Request } from 'express';
import { GetBoardMembersDto } from './dto/getBoardMembersDto.js';

@Controller('board-members')
export class BoardMembersController {
  constructor(private readonly boardMembersService: BoardMembersService) { }

  @UseGuards(JwtAuthGuard)
  @Post()
  async addMember(@Req() request: Request, @Body() addBoardMemberDto: AddBoardMemberDto) {
    if (!request.user) {
      throw new UnauthorizedException('У вас нет прав на добавление участника');
    }

    const { userId } = request.user;

    return await this.boardMembersService.addMember(userId, addBoardMemberDto);
  }

  @UseGuards(JwtAuthGuard)
  @Get()
  async getBoardMembers(@Req() request: Request, @Query() getBoardMembersDto: GetBoardMembersDto) {
    if (!request.user) {
      throw new UnauthorizedException('У вас нет прав на просмотр участников доски');
    }
  
    const { userId } = request.user;

    return await this.boardMembersService.getBoardMembers(userId, getBoardMembersDto)
  }
}
