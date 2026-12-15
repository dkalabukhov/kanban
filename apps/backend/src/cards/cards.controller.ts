import { Body, Controller, Post, Req, UnauthorizedException, UseGuards } from '@nestjs/common';
import { CardsService } from './cards.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { CreateCardDto } from './dto/createCard.dto.js';
import type { Request } from 'express';

@Controller('cards')
export class CardsController {
  constructor(private readonly cardsService: CardsService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  async createCard(
    @Req() request: Request,
    @Body() createCardDto: CreateCardDto
  ) {
    if (!request.user) {
      throw new UnauthorizedException('Необходима авторизация')
    }

    const { userId } = request.user

    return await this.cardsService.createCard(userId, createCardDto);
  }
}
