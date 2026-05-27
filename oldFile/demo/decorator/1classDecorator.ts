/**
 * 类装饰器
 */

/** 1. 简单的类装饰器，一个打印类名的装饰器函数 */
function logClass(constructot: Function) {
  console.log('1-Class is Created', constructot.name);
}

@logClass
class Person {
  constructor(public name: string) {}
}

/** 2. 类装饰器工厂 返回一个“类装饰器函数”，可以接收参数来控制装饰器的行为 */

function logClassFactoryWithParam(message: string) {
  return function (constructot: Function) {
    console.log('2-', constructot.name, message);
  };
}

@logClassFactoryWithParam('-is Created')
class Car {}

/** 3. 类装饰器扩展类，可以给类添加新的属性或方法 */
/**
 * new (...args: any[]): {} 其中 {} 表示一个最简单最松散的对象，可以有属性也可以没有属性
 * 使用interface 定义createdAt，是因为ts无法通过装饰器拿到createdAt的类型，通过添加接口Document，可以使其与类Document做同名声明合并
 */

function addTimestamp<T extends { new (...args: any[]): {} }>(constructot: T) {
  return class extends constructot {
    createdAt: Date = new Date();
  };
}
/** 因为ts无法识别装饰器中添加的属性，所以需要添加接口Document，来定义createdAt的类型 */
interface Document {
  createdAt: string;
}
@addTimestamp
class Document {
  constructor(public title: string) {}
}

const doc = new Document('Hello World');
console.log('3-', doc.title, doc.createdAt);

/** 4. 类装饰器，可以通过返回一个新的构造函数，来替换原有的构造函数 */

function replaceConstructor<T extends { new (...args: any[]): {} }>(constructot: T) {
  return class extends constructot {
    constructor(...args: any[]) {
      super(...args);
      console.log('Replace Constructor');
    }
  };
}

@replaceConstructor
class User {
  constructor(public name: string) {
    console.log('User Create');
  }
}
const user = new User('Alice');
console.log('4-', user.name);
