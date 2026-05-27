# NestJS Pro 项目指南

## 项目概述

这是一个 NestJS 后端项目，采用现代化的开发工具链和最佳实践。

## 技术栈

- **框架**: NestJS
- **语言**: TypeScript
- **运行时**: Node.js 18+
- **包管理**: npm
- **代码质量**: ESLint + Prettier
- **容器化**: Docker + Docker Compose

## 项目结构

```
nestjspro/
├── src/                    # 源代码目录
├── dist/                   # 编译输出目录
├── test/                   # 测试文件
├── Docs/                   # 文档
├── .vscode/                # VSCode 配置
├── .env                    # 环境变量（本地）
├── package.json            # 项目依赖配置
├── tsconfig.json           # TypeScript 配置
├── .eslintrc.json          # ESLint 配置
├── .prettierrc              # Prettier 配置
├── Dockerfile              # Docker 镜像配置
└── docker-compose.yml      # Docker Compose 配置
```

## 开发环境设置

### 前置要求

- Volta (用于管理 Node.js 版本)
- npm
- Docker (可选，用于容器化开发)

### 安装依赖

项目已通过 Volta 配置 Node.js 18.17.0，首次克隆后直接运行：

```bash
npm install
```

Volta 会自动使用配置的 Node.js 版本。

### 环境变量

复制 `.env.example` 到 `.env` 并配置必要的环境变量：

```bash
cp .env.example .env
```

## 常用命令

### 开发

```bash
# 启动开发服务器（热重载）
npm run start:dev

# 启动生产服务器
npm run start:prod

# 构建项目
npm run build
```

### 代码质量

```bash
# 运行 ESLint
npm run lint

# 修复 ESLint 问题
npm run lint:fix

# 格式化代码
npm run format

# 运行测试
npm run test

# 生成覆盖率报告
npm run test:cov
```

### Docker

```bash
# 构建镜像
docker build -t nestjs-pro .

# 使用 Docker Compose 启动
docker-compose up

# 后台运行
docker-compose up -d

# 停止服务
docker-compose down
```

## 代码规范

### 代码风格

- **缩进**: 2 个空格
- **引号**: 单引号
- **分号**: 必需
- **行长**: 100 字符
- **尾逗号**: 保留

这些规则由 ESLint 和 Prettier 自动执行。

### 提交规范

遵循 Conventional Commits 规范：

```
<type>(<scope>): <subject>

<body>

<footer>
```

**类型**:
- `feat`: 新功能
- `fix`: 修复 bug
- `docs`: 文档更新
- `style`: 代码风格调整
- `refactor`: 代码重构
- `perf`: 性能优化
- `test`: 测试相关
- `chore`: 构建/依赖更新
- `ci`: CI/CD 配置

**示例**:
```
feat(auth): add JWT authentication

Implement JWT-based authentication with refresh tokens.

Closes #123
```

## VSCode 推荐扩展

项目已配置推荐的 VSCode 扩展，包括：
- Prettier - Code formatter
- ESLint
- Jest Runner
- GitLens
- Docker
- YAML

首次打开项目时，VSCode 会提示安装这些扩展。

## 调试

### VSCode 调试配置

项目包含 `.vscode/launch.json` 配置，支持：
- 调试应用程序
- 调试测试

按 `F5` 启动调试。

## 常见问题

### 端口已被占用

修改 `.env` 中的 `PORT` 变量或使用 Docker 隔离环境。

### 依赖冲突

```bash
# 清除 node_modules 和 lock 文件
rm -rf node_modules package-lock.json

# 重新安装
npm install
```

### 构建失败

确保 TypeScript 配置正确：
```bash
npm run build
```

## 部署

### 生产构建

```bash
npm run build
npm run start:prod
```

### Docker 部署

```bash
docker build -t nestjs-pro:latest .
docker run -p 3000:3000 nestjs-pro:latest
```

## 贡献指南

1. 创建功能分支: `git checkout -b feature/your-feature`
2. 提交更改: `git commit -m "feat: your feature"`
3. 推送分支: `git push origin feature/your-feature`
4. 创建 Pull Request

## 许可证

MIT
