import { Module } from '@nestjs/common';
import { UserModule } from './user/user.module';
import { TaskWorkModule } from './task-work/task-work.module';

@Module({
  imports: [UserModule, TaskWorkModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
