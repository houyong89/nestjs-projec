# Project Rules

## Modification Scope

- 仅修改当前任务相关代码
- 不修改无关文件
- 不进行额外重构
- 保持修改范围最小

## TypeScript

- 禁止 any
- 保持严格类型检查

## NestJS

- Controller 只处理请求
- 业务逻辑放在 Service
- 使用 DTO

## Output

- 输出中文
- 报错信息输出原有的错误信息，不需要进行汉化
