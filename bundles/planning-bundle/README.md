# Planning Bundle

规划和架构设计配置包，提供功能规划和系统架构设计的完整支持。

## 包含内容

- **Command**: `/plan` - 规划命令，创建实现方案并等待确认
- **Agent**: `planner` - 功能规划专家子代理
- **Agent**: `architect` - 系统架构专家子代理

## 使用方式

```bash
# 安装 Planning bundle
npx agent-configs install planning-bundle

# 或单独安装
npx agent-configs install plan
npx agent-configs install planner
npx agent-configs install architect
```

## 规划流程

1. **需求分析** - 理解需求，列出假设和约束
2. **架构审查** - 分析现有代码结构，识别影响范围
3. **步骤分解** - 创建详细的实现步骤
4. **风险评估** - 识别潜在问题和缓解措施
5. **等待确认** - 必须等待用户确认后才开始编码

## 相关命令

- `/plan` - 创建实现计划
- `/code-review` - 审查实现代码
