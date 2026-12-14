import { Controller } from '@nestjs/common';
import { BoardsService } from './boards.service.js';

@Controller('boards')
export class BoardsController {
  constructor(private readonly boardsService: BoardsService) {}
}
