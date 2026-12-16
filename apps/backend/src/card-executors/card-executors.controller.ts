import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Query, Req, UnauthorizedException, UseGuards } from '@nestjs/common';
import { CardExecutorsService } from './card-executors.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { AssignCardExecutorDto } from './dto/assignCardExecutor.dto.js';
import type { Request } from 'express';
import { GetCardExecutorsDto } from './dto/getCardExecutors.dto.js';
import { DeleteCardExecutorsDto } from './dto/deleteCardExecutor.dto.js';

@Controller('card-executors')
export class CardExecutorsController {
  constructor(private readonly cardExecutorsService: CardExecutorsService) { }

  @UseGuards(JwtAuthGuard)
  @Post()
  async assignExecutor(
    @Req() request: Request,
    @Body() assignCardExecutorDto: AssignCardExecutorDto
  ) {
    if (!request.user) {
      throw new UnauthorizedException('Необходима авторизация');
    }

    const { userId } = request.user;

    return await this.cardExecutorsService.assignExecutor(userId, assignCardExecutorDto);
  }

  @UseGuards(JwtAuthGuard)
  @Get()
  async getCardExecutors(
    @Req() request: Request,
    @Query() getCardExecutorsDto: GetCardExecutorsDto,
  ) {
    if (!request.user) {
      throw new UnauthorizedException('Необходима авторизация');
    }

    const { userId } = request.user;

    return await this.cardExecutorsService.getCardExecutors(userId, getCardExecutorsDto);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async deleteExecutor(
    @Req() request: Request,
    @Param('id', ParseIntPipe) executorId: number,
    @Body() deleteCardExecutor: DeleteCardExecutorsDto,
  ) {
    if (!request.user) {
      throw new UnauthorizedException('Необходима авторизация');
    }

    const { userId } = request.user;

    return await this.cardExecutorsService.deleteExecutor(userId, executorId, deleteCardExecutor )

  }

}
