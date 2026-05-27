import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  getHello(): string {
    return 'Hello NestJS!';
  }
  @Get('info')
  getInfo(): string {
    return 'Info NestJS!';
  }
}

/**
 * @Controller 是一个装饰器，用于定义控制器
 * 控制器是处理传入HTTP请求的核心组件，每个控制器负责处理特定的请求路径和对应的HTTP方法
 * 在控制器内部使用 路由装饰器，譬如：@Get、@Post、@Put、@Delete 等，来定义不同的路由和HTTP方法
 *
 * @Get 也是一个路由装饰器，用于将控制器的方法（getHello）绑定到GET请求路径
 *
 */
