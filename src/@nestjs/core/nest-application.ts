import express, { Express } from 'express';
import '@nestjs/common';
import { Logger } from './logger';

export class NestApplication {
  // 私有化一个 express实例
  private readonly app: Express = express();

  constructor(protected readonly module: any) {}

  // 配置初始化工作
  async init() {
    /** 取出模块里面的所有控制器，然后做好路由配置 */
    const controllers = Reflect.getMetadata('controllers', this.module);
    Logger.log(`AppModule dependencies initialized`, 'InstanceLoader');

    /** 路由映射：什么样的请求方法用什么样的路径对应的哪个处理函数 */
    for (const Controller of controllers) {
      // 创建 控制器的实例
      const constructor = new Controller();
      // 获取控制器的路径前缀
      const prefix = Reflect.getMetadata('prefix', Controller) || '/';
      //解析路由
      Logger.log(`${Controller.name} {${prefix}}`, 'RoutesResolver');
    }
  }

  // 启动http服务器
  async listen(port: number) {
    await this.init();
    // 调用express实例的listen方法，监听指定端口的http请求
    await this.app.listen(port, () => {
      Logger.log(`Nest.js application is running on: http://localhost:${port}`, 'NestApplication');
    });
  }
}
