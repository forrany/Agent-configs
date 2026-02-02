# 组合方案模式

## 场景 1: TDD 工作流

```
├── Skill: skills/tdd-workflow/
├── Command: commands/tdd.md
├── Agent: agents/tdd-guide.md
└── Hook: PostToolUse (运行测试)
```

## 场景 2: 代码质量

```
├── Rules: rules/coding-style.md
├── Rules: rules/security.md
├── Hook: PostToolUse (格式化)
├── Hook: Stop (console.log 检查)
└── Agent: agents/code-reviewer.md
```

## 场景 3: 持续学习

```
├── Skill: skills/continuous-learning/
├── Hook: SessionStart (加载历史)
├── Hook: SessionEnd (保存状态)
└── Command: commands/learn.md
```

## 决策矩阵

| 需求 | 推荐 |
|------|------|
| 每次必须检查 | Rules |
| 复杂多步流程 | Skill + Command |
| 自动响应编辑 | Hook (PostToolUse) |
| 专家判断 | Agent |
| 阻止危险操作 | Hook (PreToolUse) |
| 会话状态 | Hook (Session*) |

## 平台组合建议

### Claude Code 项目

```
project/
├── CLAUDE.md                 # 核心规则
├── .claude/
│   ├── commands/             # 快捷命令
│   ├── skills/               # 工作流
│   ├── agents/               # 专家代理
│   └── settings.json         # hooks
```

### Cursor 项目

```
project/
├── .cursor/
│   ├── rules/                # 规则 (仅项目级)
│   ├── commands/
│   ├── skills/
│   ├── agents/
│   └── hooks.json
```
