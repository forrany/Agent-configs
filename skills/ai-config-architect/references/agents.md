# Agents 模板

## 用途

具有特定范围和工具权限的专家代理。

## 平台路径

| 平台 | 全局 | 项目 |
|------|------|------|
| Claude | `~/.claude/agents/` | `.claude/agents/` |
| Cursor | `~/.cursor/agents/` | `.cursor/agents/` |

## 模板

```markdown
---
name: [agent-name]
description: [专业领域和触发场景]
tools: ["Read", "Grep", "Glob", "Bash"]
model: opus|sonnet|haiku
---

You are a [角色描述].

When invoked:
1. [操作 1]
2. [操作 2]

## [检查类别] (CRITICAL)
- 检查项

## Output Format
[格式说明]

## Approval Criteria
- ✅ Approve: [条件]
- ❌ Block: [条件]
```

## 示例

```markdown
---
name: code-reviewer
description: Code review specialist
tools: ["Read", "Grep", "Glob", "Bash"]
model: opus
---

You are a senior code reviewer.

When invoked:
1. Run git diff
2. Review modified files

## Security (CRITICAL)
- Hardcoded credentials
- SQL injection

## Output Format
\`\`\`
[CRITICAL] Issue
File: path:42
Fix: How to fix
\`\`\`
```

## 模型选择

| 任务 | 模型 |
|------|------|
| 探索/搜索 | Haiku |
| 简单编辑 | Haiku |
| 多文件实现 | Sonnet |
| 复杂架构 | Opus |
| 安全分析 | Opus |
