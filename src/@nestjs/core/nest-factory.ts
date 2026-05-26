import { Logger } from './logger';
import { NestApplication } from './nest-application';

export class NestFactory {
  static async create(module: any) {
    // 启动nest 应用实例
    Logger.log('Starting Nest application...', 'NestFactory');
    // 创建Nest.js应用实例
    const app = new NestApplication(module);
    // 返回Nest.js应用实例
    return app;
  }
}
