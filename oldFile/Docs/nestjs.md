# NestJs 从入门到进阶全栈开发

## 之前有使用过nodejs 开发过服务端吗？说说常用的 Nodejs 服务端框架，并简单说明其设计思想与原理

我了解过的 nodejs 服务端开发框架（库）

1. express
2. koa
3. egg
4. nestjs

### nestjs

背书，spring boot， AOP（面向切面编程）、IoC

<details style="background:#f5f5f5;padding:10px;border-radius:6px;margin:10px 0;">
<summary>面向切面编程</summary>

把“横切逻辑”从业务代码里抽离出来，统一处理。AOP本质就是：在“不修改原代码”的情况下，动态给程序“插入”公共逻辑。核心：解偶和复用

</details>

- typescript 完全提供类型安全支持
- 清晰地模块化设计理念
- 可插拔的生态，express、fastify、websocket、graphql 等（插件化设计思想、面向切面编程）

### nestjs 核心概念

#### 模块（Module）

面向对象编程，万物皆对象，FP

万物皆**模块**

#### 控制器（Controller）

请求接收+响应处理

#### 服务（Providers）

业务逻辑处理，包含：数据库连接池、kafka驱动、clickhouse 访问、redis处理、文件IO、邮件处理、定时任务

- 数据库，PgProvider、PgService
- KafakaClientProvider、KafkaClientService

#### 中间件（Middleware）

中间件是面向切面的，通过不改变原来的逻辑，为系统提供一些个性化处理

- 日志，日志中间件
- 认证，认证中间件

#### 守卫（Guard）

- 权限控制 / 登录校验，守卫中间件

#### 过滤器（Filter）

一般可用做异常处理

#### 拦截器（Interceptor）

对请求/响应进行统一处理。
常用于

- 接口响应格式统一
- 日志统计
- 缓存
- 性能监控
