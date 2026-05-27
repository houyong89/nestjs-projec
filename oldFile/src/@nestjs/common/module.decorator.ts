import 'reflect-metadata';

interface ModuleMetadata {
  controllers: Function[];
}

export function Module(metadata: ModuleMetadata): ClassDecorator {
  return (target: Function) => {
    /** 给模块类添加元数据 AppModule，元数据的名字叫 controllers 值是 controllers 数组 [AppController]*/
    Reflect.defineMetadata('controllers', metadata.controllers, target);
  };
}
