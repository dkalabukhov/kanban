import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query, Req, UnauthorizedException, UseGuards } from '@nestjs/common';
import { BoardMembersService } from './board-members.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { AddBoardMemberDto } from './dto/addBoardMember.dto.js';
import type { Request } from 'express';
import { GetBoardMembersDto } from './dto/getBoardMembers.dto.js';
import { UpdateBoardMemberRoleDto } from './dto/updateBoardMemberRole.dto.js';
import { DeleteBoardMemberDto } from './dto/deleteBoardMember.dto.js';
import { LeaveBoardDto } from './dto/leaveBoard.dto.js';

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

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  async updateBoardMemberRole(
    @Req() request: Request,
    @Param('id', ParseIntPipe) id: number,
    @Body() updateBoardMemberRole: UpdateBoardMemberRoleDto) {
    if (!request.user) {
      throw new UnauthorizedException('У вас нет прав на просмотр участников доски');
    }

    const { userId } = request.user;

    return await this.boardMembersService.updateBoardMemberRole(userId, id, updateBoardMemberRole)
  }

  @UseGuards(JwtAuthGuard)
  @Delete('leave')
  async leaveBoard(@Req() request: Request, @Body() leaveBoardDto: LeaveBoardDto) {
    if (!request.user) {
      throw new UnauthorizedException('У вас нет прав на удаление участника из доски');
    }

    const { userId } = request.user;

    return this.boardMembersService.leaveBoard(userId, leaveBoardDto);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async deleteBoardMember(
    @Param('id', ParseIntPipe) id: number,
    @Req() request: Request,
    @Body() deleteBoardMemberDto: DeleteBoardMemberDto
  ) {
    if (!request.user) {
      throw new UnauthorizedException('У вас нет прав на удаление участника из доски');
    }

    const { userId } = request.user;

    return await this.boardMembersService.deleteBoardMember(userId, id, deleteBoardMemberDto);
  }
}
