# Commands 模板

## 用途

通过 `/command` 快速触发的工作流入口。

## 平台路径

| 平台 | 全局 | 项目 |
|------|------|------|
| Claude | `~/.claude/commands/` | `.claude/commands/` |
| Cursor | `~/.cursor/commands/` | `.cursor/commands/` |

## 模板

```markdown
---
description: [简短描述]
---

# [Command Name]

## What This Command Does

1. **Step 1** - [描述]
2. **Step 2** - [描述]

## When to Use

Use `/[command]` when:
- 场景 1
- 场景 2

## Related

- Agent: `agents/[name].md`
- Skill: `skills/[name]/`
```

## 示例

```markdown
---
description: TDD 工作流，测试先行
---

# TDD Command

## What This Command Does

1. **RED** - 写失败测试
2. **GREEN** - 最小实现
3. **REFACTOR** - 保持绿灯重构

## Related

Invokes `tdd-guide` agent
```

## Command vs Skill

| Command | Skill |
|---------|-------|
| 快捷入口 | 完整知识 |
| 简短 | 详细模式 |
| 调用 agent | 被引用 |
