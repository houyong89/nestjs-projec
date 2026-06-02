## 创建项目

```bash
nest new nestjspro
```

## 控制器

```bash
// 快速创建 user 模块
nest g module user

// 快速创建 user 控制器 --no-spec 不生成 spec 测试文件
nest g controller user --no-spec

// 创建service文件
nest g service user --no-spec
```

- 控制器负责处理传入的请求并向客户端返回响应，路由机制决定了哪个控制器将处理每个请求
- 一个控制器具有多个路由，每个路由可以执行不同的操作
  - 每个路由可以使用不同的装饰器来定义，例如 @Get、@Post、@Put、@Delete 等
  - 每个路由可以使用不同的参数来接收请求数据，例如 @Body、@Query、@Param 等
  - 每个路由可以使用不同的响应数据，例如 @Render、@Res 等

## 编程范式

- FP 函数式编程
  - 确定的数据输入和输出；没有副作用，相对独立。
  - 引用透明，对IDE友好，易于理解。
  - 如今主流的vue/react等框架都采用了函数式编程。

- OOP 面向对象编程
  - 抽象事物特征，对于理解有好
  - 封装性（高内聚低耦合）、继承性、多态性
  - Java、C#、Python 等

- FRP 函数式响应式编程
  - 适合需要对事件流进行复杂组合应用的场景
  - 响应是多用在异步的场景
  - 典型案例：rxjs，广告推荐

- AOP 面向切面编程
  - 代码的可维护性和可扩展性、代码的可重用性和可组合型
  - 逻辑集中管理；便于功能扩展、不影响业务之间的逻辑
  - 典型案例：aspectj

## Ioc和DI

- IoC（Inverse of Control）：控制反转-将控制权从应用本身转移到框架
  - IoC 是一种思想&设计模式
  - 面向对象编程中的一种，用来减低代码之间的耦合度
- DI 依赖注入（Dependency Injection）：依赖注入-将依赖的创建和管理从应用本身转移到框架
  - DI是IoC的具体实现
  - 是一种用于实现IoC的设计模式，**允许在类外创建以来对象**，并通过不同的方式将这些对象提供给类

## Nest 核心概念

![alt text](assets/image.png)

## Nestjs的生命周期

![alt text](assets/image-1.png)

## 接口服务

在接收到请求时，经过一系列处理返回需要的数据，这个过程就是接口服务

- 请求数据校验：Pipe
- 请求认证（鉴权设计）：Duard
- 路由：Controller
- 功能逻辑：Service
- 数据库操作：Repository

## Nest核心概念

- Controllers(控制器)：处理请求
- Services(服务)：数据访问和核心逻辑
- Modules(模块)：组合所有的逻辑代码
- Pipes(管道)：核验请求的数据
- Filters(过滤器)：处理异常
- Guards(守卫)：鉴权和认证
- Interceptors(拦截器)：给请求和响应添加额外的逻辑
- Repository(存储库)：负责与数据库交互，执行CRUD操作

## 配置文件

- Nestjs默认使用`@nestjs/config`库来管理配置文件
  使用方法：
  - 安装`@nestjs/config`库

    ```bash
    npm install @nestjs/config
    ```

  - 在`src/app.module.ts`中引入`ConfigModule`模块，并配置环境文件路径

    ```typescript
    import { ConfigModule } from '@nestjs/config';

    @Module({
      imports: [ConfigModule.forRoot({ isGlobal: true })],
    })
    export class AppModule {}
    ```

  - 在需要使用的文件中通过`ConfigService`来获取配置文件中的变量

    ```typescript
    import { ConfigService } from '@nestjs/config';

    constructor(private readonly configService: ConfigService) {}
    ```

### 配置文件校验

- 使用`joi`库来校验配置文件中的变量是否符合预期
