/**
 * 属性装饰器：可以装饰方法
 * 参数：
 *  target: Object,
 *  propertyKey: string | symbol
 */
import 'reflect-metadata';

/**
 *
 * @param target 装饰器的目标对象，对于静态属性来说就是类的构造函数，对于实例来说就是类的原型对象
 * @param propertyKey 装饰的属性名称
 */
function required(target: any, propertyKey: string) {
  Reflect.defineMetadata('required', true, target, propertyKey);
}

function validator(user: User) {
  for (const key in user) {
    const required = Reflect.getMetadata('required', user, key);
    if (required && !user[key as keyof User]) {
      throw new Error(`${key} is required`);
    } else {
      console.log(`${key} is required`);
    }
  }
}

class User {
  @required
  username: string = '';
}

const user = new User();
user.username = 'hy';
validator(user);
