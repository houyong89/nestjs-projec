import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api'); // 可以全局统一添加前缀
  await app.listen(process.env.PORT ?? 3000);
  console.log(`应用已启动，监听端口 ${process.env.PORT ?? 3000}`);

  type HotModule = { hot?: { accept(): void; dispose(cb: () => void): void } };
  const hot = (module as unknown as HotModule).hot;
  if (hot) {
    hot.accept();
    hot.dispose(() => void app.close());
  }
}
void bootstrap();
