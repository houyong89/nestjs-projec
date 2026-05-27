/**
 * 方法装饰器：可以装饰方法
 * 参数：
 *  target: Object,
 *  propertyKey: string | symbol
 *  descriptor: PropertyDescriptor
 */

/** 1. 日志记录 AOP（面向切面编程-公共逻辑抽离，包装老逻辑，在老逻辑前/后做一些额外的工作） */
function log(target: any, propertyKey: string, descriptor: any) {
  // 获取老得函数
  const originalMethod = descriptor.value;
  // 重写老得函数
  descriptor.value = function (...args: any[]) {
    console.log('Before Call', propertyKey, ...args);
    const result = originalMethod.apply(this, args);
    console.log('After Call', propertyKey, ...args, result);
    return result;
  };
}

class Calculator {
  @log
  add(a: number, b: number) {
    return a + b;
  }
}

const calculatorFun = new Calculator();
console.log('1-', calculatorFun.add(1, 2));

/**
 * 2. 权限检查
 *  在方法调用前，检查是否有权限调用该方法
 */
/** 事先准备的user权限列表 */
let users: Record<string, { role: string[] }> = {
  '001': { role: ['admin'] },
  '002': { role: ['member'] },
};
function checkPermission(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
  // 获取老得函数
  const originalMethod = descriptor.value;
  // 重写
  descriptor.value = function (...args: any[]) {
    let user = users[args[0] as string];
    if (user && user.role.includes('admin')) {
      // originalMethod.apply(this, args);
      Reflect.apply(originalMethod, this, args);
    } else {
      console.log('没有删除的权限');
    }
  };

  return descriptor;
}

class AdminPanel {
  @checkPermission
  deleteuser(userId: string) {
    console.log('2-', 'Delete User', userId);
  }
}

const adminPanel = new AdminPanel();
adminPanel.deleteuser('001');
