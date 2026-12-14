import { Body, Controller, Post, Req, UnauthorizedException, UseGuards } from '@nestjs/common';
import { BoardMembersService } from './board-members.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { AddBoardMemberDto } from './dto/addBoardMemberDto.js';
import type { Request } from 'express';

@Controller('board-members')
export class BoardMembersController {
  constructor(private readonly boardMembersService: BoardMembersService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  async addMember(@Req() request: Request, @Body() addBoardMemberDto: AddBoardMemberDto) {
    if (!request.user) {
      throw new UnauthorizedException('У вас нет прав на добавление участника');
    }

    const { userId } = request.user;

    return await this.boardMembersService.addMember(userId, addBoardMemberDto);
  }
}
