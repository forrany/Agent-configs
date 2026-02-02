# Hooks 模板

## 用途

基于事件的自动化触发器。

## 平台路径

| 平台 | 全局 | 项目 |
|------|------|------|
| Claude | `~/.claude/settings.json` → `hooks` | `.claude/settings.json` → `hooks` |
| Cursor | `~/.cursor/hooks.json` | `.cursor/hooks.json` |

## Hook 类型

| Hook | 触发时机 | 用途 |
|------|----------|------|
| PreToolUse | 工具执行前 | 验证、阻止 |
| PostToolUse | 工具执行后 | 格式化、检查 |
| Stop | 响应完成 | 验证 |
| SessionStart | 新会话 | 加载上下文 |
| SessionEnd | 会话结束 | 持久化 |

## Claude 格式

```json
{
  "hooks": {
    "PostToolUse": [{
      "matcher": "tool == \"Edit\"",
      "hooks": [{"type": "command", "command": "..."}],
      "description": "..."
    }]
  }
}
```

## Cursor 格式

```json
{
  "PostToolUse": [{
    "matcher": "tool == \"Edit\"",
    "hooks": [{"type": "command", "command": "..."}]
  }]
}
```

## Matcher 语法

```
tool == "Bash"                              # 匹配工具
tool == "Bash" && tool_input.command matches "npm"
tool == "Edit" && tool_input.file_path matches "\\.ts$"
*                                           # 匹配所有
```

## 常用模式

### 自动格式化
```json
{"matcher": "tool == \"Edit\" && tool_input.file_path matches \"\\.(ts|tsx)$\"",
 "hooks": [{"type": "command", "command": "npx prettier --write \"$FILE_PATH\""}]}
```

### console.log 检查
```json
{"matcher": "tool == \"Edit\" && tool_input.file_path matches \"\\.(ts|js)$\"",
 "hooks": [{"type": "command", "command": "grep -n 'console.log' \"$FILE_PATH\" && echo 'WARNING' >&2 || true"}]}
```
