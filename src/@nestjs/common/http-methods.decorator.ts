import 'reflect-metadata';

export function Get(): MethodDecorator {
  return (target: any, propertyKey: string | symbol, descriptor: PropertyDescriptor) => {
    Reflect.defineMetadata('path', '/', target, propertyKey);
    Reflect.defineMetadata('method', 'GET', target, propertyKey);
  };
}
