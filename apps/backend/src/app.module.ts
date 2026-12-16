import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ConfigModule } from '@nestjs/config'
import { AuthModule } from './auth/auth.module.js';
import { UsersModule } from './users/users.module.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { BoardsModule } from './boards/boards.module.js';
import { BoardMembersModule } from './board-members/board-members.module.js';
import { ColumnsModule } from './columns/columns.module.js';
import { CardsModule } from './cards/cards.module.js';
import { CardExecutorsModule } from './card-executors/card-executors.module.js';
import { CommentsModule } from './comments/comments.module.js';

@Module({
  controllers: [AppController],
  providers: [AppService],
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    AuthModule,
    UsersModule,
    PrismaModule,
    BoardsModule,
    BoardMembersModule,
    ColumnsModule,
    CardsModule,
    CardExecutorsModule,
    CommentsModule
  ],
})
export class AppModule {}
