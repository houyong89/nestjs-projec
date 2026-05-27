import { Module } from '@nestjs/common';
import { TaskWorkController } from './task-work.controller';
import { TaskWorkService } from './task-work.service';

@Module({
  controllers: [TaskWorkController],
  providers: [TaskWorkService],
})
export class TaskWorkModule {}
