import { Module } from '@nestjs/common';
import { UserModule } from './user/user.module';
import { TaskWorkModule } from './task-work/task-work.module';
import { ConfigModule } from '@nestjs/config';
import configuration from './configuration';
import * as joi from 'joi';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
      validationSchema: joi.object({
        DB_PORT: joi.number().valid(3306, 3308).default(3306),
        DB_HOST: joi.string().domain().default('localhost'),
        DB_IP: joi.string().ip().default('127.0.0.1'),
      }),
    }),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'example',
      database: 'testdb',
      // 同步本地的schema与数据库 -> 初始化时使用
      synchronize: true,
      // 日志等级
      logging: ['error'],
    }),
    UserModule,
    TaskWorkModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
