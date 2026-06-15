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

## ORM

- Object Relational Mapping（ORM）：对象关系映射
- 一种将数据库中的表映射到应用程序中的对象的技术
- 使开发人员能够以面向对象的方式与数据库交互，而不是直接使用SQL语句

### ORM 特点

- 方便维护：数据模型定义在同一个地方，方便重构
- 代码量少，对接多种库：代码逻辑更易懂
- 工具多、自动化能力强：**数据库删除关联数据**、事务操作等

### 数据库相关概念

- 关系型数据库：MySQL、PostgreSQL、SQLite等
  - 关系型数据库是一种基于关系模型的数据库，每个数据表都由行和列组成，行表示数据记录，列表示数据字段。
  - 本质上就是一张二维表格，每个单元格都是一个数据记录。
  - 优点：易于维护、使用方便、支持复杂查询效率高
  - 缺点：读写性能差、灵活性差
  - 场景：各类业务系统、管理系统、安全性较高的场景
- 非关系型数据库：MongoDB、Redis等
  - 非关系型数据库是一种不基于关系模型的数据库，例如文档数据库、键值对数据库等。
  - 它们不使用关系模型来存储数据，而是使用其他数据结构来存储数据。
  - 优点：易于扩展、大文件存储、查询速度快
  - 缺点：复杂计算与联合查询效率低
  - 场景：多格式&海量数据、分布式消息系统、统计排行等

## NestCli 常用命令

- `nest g module(mo) <module-name>`：生成一个新的模块
- `nest g controller(co) <controller-name>`：生成一个新的控制器
- `nest g service(s) <service-name>`：生成一个新的服务
- `nest g resource(res) <resource-name>`：生成一个新的接口(完整的模块)

## RESful风格API开发

- RESful：不是标准也不是协议，只是一种风格，
- 常规接口，根据不同接口完成不同的操作
- RESful接口，相同的路径根据请求方法不同执行不同的操作
