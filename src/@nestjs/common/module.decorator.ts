import 'reflect-metadata';

interface ModuleMetadata {
  controllers: Function[];
}

export function Module(metadata: ModuleMetadata): ClassDecorator {
  return (target: Function) => {
    //TODO: 处理模块元数据
  };
}
