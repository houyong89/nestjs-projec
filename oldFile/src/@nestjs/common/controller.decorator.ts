import 'reflect-metadata';

interface ControllerOptions {
  prefix?: string;
}

/**
 * @Controller 装饰器，用于定义控制器
 * @param options 控制器选项，用于配置控制器的路由前缀
 * 前缀可以为空、也可以是一个非空字符串、或者是一个对象
 */
// ts 特有的函数重载
export function Controller(): ClassDecorator; // 空的前缀
export function Controller(prefix: string): ClassDecorator; // 路径前缀
export function Controller(options: ControllerOptions): ClassDecorator; // 选项前缀

export function Controller(prefixOptions?: string | ControllerOptions): ClassDecorator {
  let options: ControllerOptions = {};
  if (typeof prefixOptions === 'string') {
    options.prefix = prefixOptions;
  } else if (prefixOptions) {
    options = prefixOptions;
  }
  /** 类装饰器 */
  return (target: Function) => {
    /** 给控制器添加prefix路径前缀的元数据 */
    Reflect.defineMetadata('prefix', options.prefix || '', target);
  };
}
