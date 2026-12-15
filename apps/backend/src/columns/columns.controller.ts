import { Body, Controller, Get, Post, Query, Req, UnauthorizedException, UseGuards } from '@nestjs/common';
import { ColumnsService } from './columns.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import type { Request } from 'express';
import { CreateColumnDto } from './dto/createColumn.dto.js';
import { GetColumnsDto } from './dto/getColumns.dto.js';

@Controller('columns')
export class ColumnsController {
  constructor(private readonly columnsService: ColumnsService) { }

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

  @UseGuards(JwtAuthGuard)
  @Get()
  async getColumns(@Req() request: Request, @Query() getColumnsDto: GetColumnsDto) {
    if (!request.user) {
      throw new UnauthorizedException('У вас нет прав на просмотр списка колонок')
    }

    const { userId } = request.user;

    return await this.columnsService.getColumns(userId, getColumnsDto);
  }
}
