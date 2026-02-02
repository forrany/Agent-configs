# Skills 模板

## 用途

可触发的领域专业知识和工作流程。

## 平台路径

| 平台 | 全局 | 项目 |
|------|------|------|
| Claude | `~/.claude/skills/[name]/` | `.claude/skills/[name]/` |
| Cursor | `~/.cursor/skills/[name]/` | `.cursor/skills/[name]/` |

## 结构

```
skill-name/
├── SKILL.md          # 必需 (<500行)
├── references/       # 详细文档
└── scripts/          # 可执行脚本
```

## SKILL.md 模板

```markdown
---
name: [skill-name]
description: [触发场景，包含关键词，1-1024字符]
metadata:
  author: your-name
  version: "1.0"
---

# [Skill Title]

## When to Activate
- 场景 1
- 场景 2

## Core Workflow

### Step 1
\`\`\`
[示例]
\`\`\`

## Patterns

### [模式名称]
\`\`\`
[代码模式]
\`\`\`
```

## 规范

| 字段 | 要求 |
|------|------|
| name | 小写+连字符，1-64字符 |
| description | 1-1024字符 |
| SKILL.md | <500 行 |

## 渐进式加载

1. **Metadata** (~100 tokens) - 始终加载
2. **SKILL.md** (<5000 tokens) - 激活时加载
3. **references/** - 按需加载
