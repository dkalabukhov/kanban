import { Module } from '@nestjs/common';
import { BoardMembersService } from './board-members.service.js';
import { BoardMembersController } from './board-members.controller.js';

@Module({
  controllers: [BoardMembersController],
  providers: [BoardMembersService],
})
export class BoardMembersModule {}
