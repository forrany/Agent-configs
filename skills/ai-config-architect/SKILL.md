---
name: ai-config-architect
description: AI 编程工具配置架构师。支持 Claude Code 和 Cursor 双平台，生成 rules、skills、commands、hooks、agents 配置。触发场景：(1) 总结项目经验为规则 (2) 创建工作流技能 (3) 设计自动化 hooks (4) 配置子代理 (5) 决策配置类型。使用前会询问目标平台和作用域。
metadata:
  author: everything-claude-code
  version: "1.0"
---

# AI Config Architect

支持 Claude Code / Cursor 双平台的配置生成器。

## 使用流程

生成配置前，先确认：

1. **目标平台**: Claude Code 或 Cursor
2. **作用域**: 全局 (global) 或 项目 (project)

## 平台路径映射

| 类型 | Claude Global | Claude Project | Cursor Global | Cursor Project |
|------|---------------|----------------|---------------|----------------|
| Commands | `~/.claude/commands/` | `.claude/commands/` | `~/.cursor/commands/` | `.cursor/commands/` |
| Skills | `~/.claude/skills/` | `.claude/skills/` | `~/.cursor/skills/` | `.cursor/skills/` |
| Agents | `~/.claude/agents/` | `.claude/agents/` | `~/.cursor/agents/` | `.cursor/agents/` |
| Rules | `~/.claude/rules/` | `CLAUDE.md` | - | `.cursor/rules/` |
| Hooks | `~/.claude/settings.json` | `.claude/settings.json` | `~/.cursor/hooks.json` | `.cursor/hooks.json` |

## 配置类型决策

```
需求 → 类型
├── 始终遵守的约束 → Rules
├── 触发式工作流   → Skills
├── 快捷命令入口   → Commands
├── 事件自动响应   → Hooks
└── 专家代理范围   → Agents
```

## 平台差异

| 特性 | Claude Code | Cursor |
|------|-------------|--------|
| Rules 位置 | `CLAUDE.md` 或 `.claude/rules/` | `.cursor/rules/` (仅项目级) |
| Hooks 格式 | 合并到 `settings.json` | 独立 `hooks.json` |
| 全局 Rules | 支持 | 不支持 |

## 详细指南

按需查阅：

- [平台配置详解](references/platforms.md) - Claude vs Cursor 差异
- [Rules 模板](references/rules.md)
- [Skills 模板](references/skills.md)
- [Commands 模板](references/commands.md)
- [Hooks 模板](references/hooks.md)
- [Agents 模板](references/agents.md)
- [组合方案](references/patterns.md)
