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
