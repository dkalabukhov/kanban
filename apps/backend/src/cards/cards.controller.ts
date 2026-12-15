import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query, Req, UnauthorizedException, UseGuards } from '@nestjs/common';
import { CardsService } from './cards.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { CreateCardDto } from './dto/createCard.dto.js';
import type { Request } from 'express';
import { GetColumnCardsDto } from './dto/getColumnCards.dto.js';
import { UpdateCardDto } from './dto/updateCard.dto.js';
import { MoveCardDto } from './dto/moveCard.dto.js';

@Controller('cards')
export class CardsController {
  constructor(private readonly cardsService: CardsService) { }

  @UseGuards(JwtAuthGuard)
  @Post()
  async createCard(
    @Req() request: Request,
    @Body() createCardDto: CreateCardDto
  ) {
    if (!request.user) {
      throw new UnauthorizedException('Необходима авторизация');
    }

    const { userId } = request.user;

    return await this.cardsService.createCard(userId, createCardDto);
  }

  @UseGuards(JwtAuthGuard)
  @Get()
  async getColumnCards(
    @Query() getColumnCardsDto: GetColumnCardsDto,
    @Req() request: Request
  ) {
    if (!request.user) {
      throw new UnauthorizedException('Необходима авторизация');
    }

    const { userId } = request.user;

    return await this.cardsService.getColumnCards(userId, getColumnCardsDto)
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  async getCardById(
    @Param('id', ParseIntPipe) cardId: number,
    @Req() request: Request
  ) {
    if (!request.user) {
      throw new UnauthorizedException('Необходима авторизация');
    }

    const { userId } = request.user;

    return await this.cardsService.getCardById(userId, cardId);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id/move')
  async moveCard(
    @Req() request: Request,
    @Param('id', ParseIntPipe) cardId: number,
    @Body() moveCardDto: MoveCardDto,
  ) {
    if (!request.user) {
      throw new UnauthorizedException('Необходима авторизация');
    }

    const { userId } = request.user;

    return await this.cardsService.moveCard(userId, cardId, moveCardDto)
  }

  @UseGuards(JwtAuthGuard)
  @Patch(":id")
  async updateCard(
    @Req() request: Request,
    @Param('id', ParseIntPipe) cardId: number,
    @Body() updateCardDto: UpdateCardDto
  ) {
    if (!request.user) {
      throw new UnauthorizedException('Необходима авторизация');
    }

    const { userId } = request.user;

    return await this.cardsService.updateCard(userId, cardId, updateCardDto);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async deleteCard(
    @Req() request: Request,
    @Param('id', ParseIntPipe) cardId: number,
  ) {
    if (!request.user) {
      throw new UnauthorizedException('Необходима авторизация');
    }

    const { userId } = request.user;

    return await this.cardsService.deleteCard(userId, cardId);
  }
}
