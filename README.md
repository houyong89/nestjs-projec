## 学习目标

- 学习Nest.js的基本概念和使用方法
- 学习手写Nest.js的代码，理解其内部工作原理

## Nest的依赖包

- @nestjs/core Nest.js核心模块，提供启构建、启动和管理Nest.js应用的基础设施
- @nestjs/common 包含了构建Nest.js应用程序基础设施和常用装饰器，想控制器、服务、中间件、守卫、拦截器、管道、异常过滤器等
- rxjs 用于构建异步和事件驱动程序的库
- reflect-metadata 实现元数据编程的库，提供元数据反射API，用于在运行时获取类、属性、方法等元数据的库
- @nestjs/platform-express 基于Express.js的平台模块，提供基于Express.js的Nest.js应用的基础设施，提供中间件、路由等功能

## tsconfig.json

- "target": "esnext", 指定目标JavaScript版本为ESNext
- "module": "nodenext", 指定生成的模块代码系统
- "moduleResolution": "nodenext", 如何查找第三方模块
- "experimentalDecorators": true 启动试验性装饰器支持

## 装饰器

- 装饰器是一种特殊的声明，可以附加到类、方法、访问符、属性上面，可以修改行为
- 类装饰器
  - 用于类构造甘薯，可以用于修改类的定义
  - 参数：constructor: Function
- 方法装饰器
  - 用法语方法，可以修改方法的行为
  - 参数: target: Object, propertyKey: string, descriptor: PropertyDescriptor
- 访问符装饰器
  - 用于类的访问属性（getter || setter）
  - 参数: target: Object, propertyKey: string, descriptor: PropertyDescriptor
- 属性装饰器
  - 用于类的属性
  - 参数: target: Object, propertyKey: string
- 参数装饰器
  - 用于方法的参数
  - 参数: target: Object, propertyKey: string, parameterIndex: number
- 装饰器的执行顺序
  - 参数装饰器先于方法装饰器执行；
  - 属性装饰器、方法装饰器、访问符装饰器按照出现的顺序，从上往下执行
  - 类装饰器最后执行
