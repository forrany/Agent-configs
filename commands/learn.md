# /learn - 提取可复用的 Patterns

分析当前会话，提取值得保存为 skills 或 instincts 的 patterns。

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

### v1: Learned Skill

创建 skill 文件到 `~/.claude/skills/learned/[pattern-name].md`：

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

### v2: Instinct (高级)

创建 instinct 文件到 `~/.claude/homunculus/instincts/personal/[id].md`：

```markdown
---
id: [pattern-id]
trigger: "[触发条件]"
confidence: 0.5
domain: "[domain: code-style, testing, git, debugging, workflow]"
source: "session-observation"
---

# [Pattern 名称]

## Action
[应该采取的行动]

## Evidence
- [支持这个 pattern 的证据]
```

## 处理流程

1. 回顾会话，寻找可提取的 patterns
2. 识别最有价值/可复用的洞见
3. 询问用户偏好（skill 或 instinct）
4. 起草对应文件
5. 询问用户确认后保存

## 注意事项

- **不要**提取简单问题（拼写错误、简单语法错误）
- **不要**提取一次性问题（特定 API 故障等）
- **聚焦**于能在未来会话中节省时间的 patterns
- **保持聚焦** - 每个 skill/instinct 只包含一个 pattern

## v1 vs v2 对比

| 特性 | Skill (v1) | Instinct (v2) |
|------|------------|---------------|
| 粒度 | 完整 pattern | 原子行为 |
| 置信度 | 无 | 0.3-0.9 |
| 进化 | 直接使用 | 可聚合为 skill/command/agent |
| 存储位置 | `~/.claude/skills/learned/` | `~/.claude/homunculus/instincts/` |

## 相关命令

| 命令 | 说明 |
|------|------|
| `/instinct-status` | 查看已学习的 instincts |
| `/evolve` | 将相关 instincts 进化为更高级结构 |

## 完整功能

如需使用完整的持续学习功能，请参考 `bundles/continuous-learning/` bundle。
