import { Module } from '@nestjs/common';
import { UserModule } from './user/user.module';
import { TaskWorkModule } from './task-work/task-work.module';
import config from 'config';
// import Joi from 'joi';

console.log('==c', config.get('database'));
@Module({
  imports: [UserModule, TaskWorkModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
