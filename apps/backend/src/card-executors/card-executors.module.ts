import { Module } from '@nestjs/common';
import { CardExecutorsService } from './card-executors.service.js';
import { CardExecutorsController } from './card-executors.controller.js';

@Module({
  controllers: [CardExecutorsController],
  providers: [CardExecutorsService],
})
export class CardExecutorsModule {}
