import { Body, Controller, Post, Req, UnauthorizedException, UseGuards } from '@nestjs/common';
import { CardExecutorsService } from './card-executors.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { AssignCardExecutorDto } from './dto/assignCardExecutor.dto.js';
import type { Request } from 'express';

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
}
