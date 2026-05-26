import express, {
  Express,
  Request as ExpressRequest,
  Response as ExpressResponse,
  NextFunction,
} from 'express';
import '@nestjs/common';
import { Logger } from './logger';
import path from 'path';

type ExpressRouteMethod = 'get' | 'post' | 'put' | 'delete' | 'patch' | 'options' | 'head' | 'all';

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

      const controllerPrototype = Controller.prototype;
      // 遍历类的原型上的方法名
      for (const methodName of Object.getOwnPropertyNames(controllerPrototype)) {
        // 获取原型上的方法
        const method = controllerPrototype[methodName];
        // 获取此函数上绑定的方法名的元数据
        const httpMethod = Reflect.getMetadata('method', method) as string | undefined;
        // 获取次函数上绑定的路径的元数据
        const pathMetadata = Reflect.getMetadata('path', method);
        // 如果方法名不存在，则不处理
        if (!httpMethod) {
          continue;
        }
        // 拼出完整的路由路径
        const routerPath = path.posix.join('/', prefix, pathMetadata);
        // 配置路由，当客户端使用httpMethod方法访问routerPath路径时，调用method方法
        const routeMethod = httpMethod.toLowerCase() as ExpressRouteMethod;
        this.app[routeMethod](
          routerPath,
          (req: ExpressRequest, res: ExpressResponse, next: NextFunction) => {
            const result = method.call(constructor);
            res.send(result);
          },
        );
      }
      Logger.log(`Nest application successfully `, 'NestApplication');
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
