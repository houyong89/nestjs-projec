// 导入NestFactory模块，用于创建Nest.js应用实例
import { NestFactory } from './@nestjs/core';
// 导入AppModule根模块
import { AppModule } from './app.module';

// 定义一个异步函数，用来创建Nest实例并且启动应用
async function bootstrap() {
  // 创建Nest.js应用实例
  const app = await NestFactory.create(AppModule);
  // 在底层使用Express作为底层服务器
  // 监听端口3000
  await app.listen(3000);
}
bootstrap();
