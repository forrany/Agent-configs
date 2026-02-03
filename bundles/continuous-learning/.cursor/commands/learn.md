# /learn - 提取可复用的 Patterns

分析当前会话，提取值得保存为 skills 的 patterns。

## 触发

在会话中任意时刻运行 `/learn`，当你解决了一个非平凡的问题时。

## 要提取的内容

寻找以下类型的 patterns：

### 1. 错误解决模式
- 遇到了什么错误？
- 根本原因是什么？
- 如何修复的？
- 这个方案是否可复用于类似错误？

### 2. 调试技巧
- 非显而易见的调试步骤
- 有效的工具组合
- 诊断模式

### 3. 变通方案
- 库的特殊行为
- API 限制
- 版本特定的修复

### 4. 项目特定模式
- 发现的代码库约定
- 做出的架构决策
- 集成模式

## 输出格式

创建 skill 文件到 `~/.cursor/skills/learned/[pattern-name].md`：

```markdown
# [描述性的 Pattern 名称]

**Extracted:** [日期]
**Context:** [适用场景简述]

## Problem
[这个 pattern 解决什么问题 - 要具体]

## Solution
[pattern/技巧/变通方案]

## Example
[如果适用，代码示例]

## When to Use
[触发条件 - 什么情况应该激活这个 skill]
```

## 处理流程

1. 回顾会话，寻找可提取的 patterns
2. 识别最有价值/可复用的洞见
3. 起草 skill 文件
4. 询问用户确认后保存
5. 保存到 `~/.cursor/skills/learned/`

## 注意事项

- **不要**提取简单问题（拼写错误、简单语法错误）
- **不要**提取一次性问题（特定 API 故障等）
- **聚焦**于能在未来会话中节省时间的 patterns
- **保持聚焦** - 每个 skill 只包含一个 pattern

## 与 Instincts 的区别

| 特性 | Skill (v1) | Instinct (v2) |
|------|------------|---------------|
| 粒度 | 完整 pattern | 原子行为 |
| 置信度 | 无 | 0.3-0.9 |
| 进化 | 直接使用 | 可聚合为 skill/command/agent |
| 创建方式 | 手动 `/learn` | 自动观察 |

如果你想使用更高级的 instinct-based 学习系统，可以：
- 使用 `/instinct-status` 查看已学习的 instincts
- 使用 `/evolve` 将相关 instincts 进化为更高级结构
