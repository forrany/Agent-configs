# 平台配置详解

## 路径映射表

| 类型 | Claude Global | Claude Project | Cursor Global | Cursor Project |
|------|---------------|----------------|---------------|----------------|
| Commands | `~/.claude/commands/` | `.claude/commands/` | `~/.cursor/commands/` | `.cursor/commands/` |
| Skills | `~/.claude/skills/` | `.claude/skills/` | `~/.cursor/skills/` | `.cursor/skills/` |
| Agents | `~/.claude/agents/` | `.claude/agents/` | `~/.cursor/agents/` | `.cursor/agents/` |
| Rules | `~/.claude/rules/` | `CLAUDE.md` | ❌ | `.cursor/rules/` |
| Hooks | `~/.claude/settings.json` | `.claude/settings.json` | `~/.cursor/hooks.json` | `.cursor/hooks.json` |

## 平台差异

### Rules

| 特性 | Claude Code | Cursor |
|------|-------------|--------|
| 全局级 | ✅ `~/.claude/rules/*.md` | ❌ 不支持 |
| 项目级 | ✅ `CLAUDE.md` 或 `.claude/rules/` | ✅ `.cursor/rules/*.md` |
| 单文件 | ✅ `CLAUDE.md` | ❌ 必须目录 |

### Hooks

| 特性 | Claude Code | Cursor |
|------|-------------|--------|
| 存储 | 合并到 `settings.json` 的 `hooks` 字段 | 独立 `hooks.json` |
| 合并方式 | 深度合并 | 文件覆盖 |

## 生成示例

### Claude Code 项目级 Command

```bash
# 路径: .claude/commands/tdd.md
```

```markdown
---
description: TDD 工作流
---

# TDD Command
...
```

### Cursor 项目级 Rule

```bash
# 路径: .cursor/rules/security.md
```

```markdown
# Security Rules
...
```

### Claude Code 全局 Hooks

```bash
# 路径: ~/.claude/settings.json
```

```json
{
  "hooks": {
    "PostToolUse": [...]
  }
}
```

### Cursor 项目级 Hooks

```bash
# 路径: .cursor/hooks.json
```

```json
{
  "PostToolUse": [...]
}
```
