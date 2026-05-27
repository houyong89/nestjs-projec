/**
 * 参数装饰器：可以装饰方法
 * 参数：
 *  target: Object,
 *  propertyKey: string | symbol
 */
import 'reflect-metadata';

function validate(target: any, propertyKey: string, index: number) {
  const existingRequiredParam = Reflect.getMetadata('requiredParam', target, propertyKey) || [];
  existingRequiredParam.push(index);
  Reflect.defineMetadata('requiredParam', existingRequiredParam, target, propertyKey);
}

function validateParameter(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
  const originMethod = descriptor.value;
  descriptor.value = function (...args: any[]) {
    const existingRequiredParam =
      Reflect.getOwnMetadata('requiredParam', target, propertyKey) || [];
    for (const index of existingRequiredParam) {
      if (args[index] === undefined) {
        throw new Error(`Parameter ${index} is required`);
      }
    }
    return originMethod.apply(this, args);
  };
}

class User {
  constructor(
    private name: string,
    private age: number,
  ) {}

  @validateParameter
  searchPerson(@validate userName: string, userAge: number) {
    this.name = userName;
    this.age = userAge;
  }
}

const user = new User('hy', 18);
user.searchPerson('hy', 0);
