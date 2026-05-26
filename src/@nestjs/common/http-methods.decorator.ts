import 'reflect-metadata';

export function Get(path: string = ''): MethodDecorator {
  /**
   * target：控制器实例的原型，AppController.prototype
   * propertyKey： 方法键名 index
   * descriptor： index方法的描述符，包含方法的元数据
   */
  return (target: any, propertyKey: string | symbol, descriptor: PropertyDescriptor) => {
    /** 给方法添加path路径元数据 */
    Reflect.defineMetadata('path', path || '/', descriptor.value);
    /** 给方法添加method方法元数据 */
    Reflect.defineMetadata('method', 'GET', descriptor.value);
  };
}
