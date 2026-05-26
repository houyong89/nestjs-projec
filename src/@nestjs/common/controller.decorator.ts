import 'reflect-metadata';

export function Controller(): ClassDecorator {
  return (target: Function) => {
    //TODO: 处理控制器元数据
  };
}
