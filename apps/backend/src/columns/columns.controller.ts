import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query, Req, UnauthorizedException, UseGuards } from '@nestjs/common';
import { ColumnsService } from './columns.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import type { Request } from 'express';
import { CreateColumnDto } from './dto/createColumn.dto.js';
import { GetColumnsDto } from './dto/getColumns.dto.js';
import { UpdateColumnDto } from './dto/updateColumn.dto.js';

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

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  async updateColumn(
    @Req() request: Request,
    @Body() updateColumnDto: UpdateColumnDto,
    @Param('id', ParseIntPipe) columnId: number) {
    if (!request.user) {
      throw new UnauthorizedException('У вас нет прав на изменение колонки')
    }

    const { userId } = request.user;

    return await this.columnsService.updateColumn(userId, columnId, updateColumnDto);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async deleteColumn(
    @Param('id', ParseIntPipe) columnId: number,
    @Req() request: Request) {
    if (!request.user) {
      throw new UnauthorizedException('У вас нет прав на изменение колонки')
    }

    const { userId } = request.user;

    return await this.columnsService.deleteColumn(userId, columnId)
  }
}
