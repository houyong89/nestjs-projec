import express, { Express } from 'express';
import { Logger } from './logger';

export class NestApplication {
  // 私有化一个 express实例
  private readonly app: Express = express();

  constructor(protected readonly module: any) {}

  // 配置初始化工作
  async init() {}

  // 启动http服务器
  async listen(port: number) {
    await this.init();
    // 调用express实例的listen方法，监听指定端口的http请求
    await this.app.listen(port, () => {
      Logger.log(`Nest.js application is running on: http://localhost:${port}`, 'NestApplication');
    });
  }
}
