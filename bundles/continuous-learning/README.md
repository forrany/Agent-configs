# Continuous Learning Bundle

从会话中自动提取可复用的 patterns，让 AI 具备"学习意识"。

## 核心理念

> 如果你不得不多次重复相同的提示，或者 AI 遇到了同样的问题——这些 patterns 应该被保存下来。

## 功能特点

### v1: Learned Skills（简单版）

使用 Stop hook 在会话结束时评估，直接提取为完整 skills。

- **优点**: 简单直接，立即可用
- **存储位置**: `~/.claude/skills/learned/`
- **适合**: 希望快速开始的用户

### v2: Instincts + Evolution（高级版）

使用 PreToolUse/PostToolUse hooks 实时观察，创建原子级 "instincts"（带置信度），支持进化。

- **优点**: 更精细的学习，支持置信度衰减和进化
- **存储位置**: `~/.claude/homunculus/`
- **适合**: 希望深度定制的高级用户

## 安装

### 对于 Claude Code

```bash
# 复制整个 .claude 目录到你的项目或用户目录
cp -r .claude/* ~/.claude/

# 或者只复制到项目
cp -r .claude/* /path/to/project/.claude/
```

### 对于 Cursor

```bash
# 复制 .cursor 目录到你的项目
cp -r .cursor/* /path/to/project/.cursor/
```

## Hook 配置

### 基础配置（v1 - 仅 Stop hook）

在 `settings.json` 中添加：

```json
{
  "hooks": {
    "Stop": [{
      "matcher": "*",
      "hooks": [{
        "type": "command",
        "command": "node ~/.claude/hooks/learning-end.js"
      }]
    }]
  }
}
```

### 高级配置（v2 - 包含观察 hooks）

```json
{
  "hooks": {
    "Stop": [{
      "matcher": "*",
      "hooks": [{
        "type": "command",
        "command": "node ~/.claude/hooks/learning-end.js"
      }]
    }],
    "PreToolUse": [{
      "matcher": "*",
      "hooks": [{
        "type": "command",
        "command": "node ~/.claude/hooks/observe.js pre"
      }]
    }],
    "PostToolUse": [{
      "matcher": "*",
      "hooks": [{
        "type": "command",
        "command": "node ~/.claude/hooks/observe.js post"
      }]
    }]
  }
}
```

## 命令

| 命令 | 说明 |
|------|------|
| `/learn` | 手动提取当前会话的 patterns |
| `/instinct-status` | 显示所有已学习的 instincts 及置信度 |
| `/evolve` | 将相关 instincts 聚合为 skills/commands/agents |

## 目录结构

```
~/.claude/
├── skills/
│   └── learned/                # v1: 直接学习的 skills
│       ├── error-fix-xyz.md
│       └── workaround-abc.md
│
└── homunculus/                 # v2: instinct-based 学习
    ├── identity.json           # 你的档案
    ├── observations.jsonl      # 当前会话观察
    ├── observations.archive/   # 历史观察
    ├── instincts/
    │   ├── personal/           # 自动学习的 instincts
    │   └── inherited/          # 从他人导入的
    └── evolved/
        ├── agents/             # 进化出的 agents
        ├── skills/             # 进化出的 skills
        └── commands/           # 进化出的 commands
```

## Pattern 类型

| Pattern | 说明 |
|---------|------|
| `error_resolution` | 特定错误如何被解决 |
| `user_corrections` | 用户纠正的行为 |
| `workarounds` | 框架/库的变通方案 |
| `debugging_techniques` | 有效的调试方法 |
| `project_specific` | 项目特定的约定 |

## Instinct 置信度（v2）

| 分数 | 含义 | 行为 |
|------|------|------|
| 0.3 | 尝试性 | 建议但不强制 |
| 0.5 | 中等 | 在相关时应用 |
| 0.7 | 强 | 自动批准应用 |
| 0.9 | 近乎确定 | 核心行为 |

## 为什么使用 Stop Hook？

> "v1 依赖 skills 进行观察。Skills 是概率性的——触发率约 50-80%。v2 使用 hooks 进行观察（100% 可靠），instincts 作为学习的原子单位。"

- **UserPromptSubmit**: 每条消息都运行 → 增加延迟
- **Stop**: 只在会话结束运行一次 → 轻量级

## 相关资源

- [The Longform Guide](https://github.com/affaan-m/everything-claude-code) - Continuous learning 章节
- [Homunculus](https://github.com/humanplane/homunculus) - v2 架构的灵感来源

## 许可

MIT
