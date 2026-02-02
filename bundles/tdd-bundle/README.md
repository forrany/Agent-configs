# TDD Bundle

测试驱动开发（TDD）完整工作流配置包。

## 包含内容

- **Command**: `/tdd` - TDD 工作流命令，执行 RED-GREEN-REFACTOR 循环
- **Skill**: `tdd-workflow` - TDD 最佳实践和测试模式
- **Agent**: `tdd-guide` - TDD 指导专家子代理

## 使用方式

```bash
# 安装 TDD bundle
npx agent-configs install tdd-bundle

# 或单独安装
npx agent-configs install tdd
npx agent-configs install tdd-workflow
npx agent-configs install tdd-guide
```

## TDD 工作流

1. **RED** - 写一个失败的测试
2. **GREEN** - 写最少的代码让测试通过
3. **REFACTOR** - 重构代码，保持测试通过

## 相关命令

- `/tdd` - 启动 TDD 工作流
- `/test-coverage` - 检查测试覆盖率
- `/e2e` - 运行 E2E 测试
