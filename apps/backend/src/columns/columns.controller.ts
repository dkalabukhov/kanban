import { Body, Controller, Post, Req, UnauthorizedException, UseGuards } from '@nestjs/common';
import { ColumnsService } from './columns.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import type { Request }  from 'express';
import { CreateColumnDto } from './dto/createColumn.dto.js';

@Controller('columns')
export class ColumnsController {
  constructor(private readonly columnsService: ColumnsService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  async createColumn(
    @Req() request: Request,
    @Body() createColumnDto: CreateColumnDto
  ) {
    if (!request.user) {
      throw new UnauthorizedException('У вас нет прав на создание колонки')
    }

    const { userId } = request.user;

    return await this.columnsService.createColumn(userId, createColumnDto);
  }
}
