# Hooks 模板

## 用途

基于事件的自动化触发器。

## 平台路径

| 平台 | 全局 | 项目 |
|------|------|------|
| Claude | `~/.claude/settings.json` → `hooks` | `.claude/settings.json` → `hooks` |
| Cursor | `~/.cursor/hooks.json` | `.cursor/hooks.json` |

## Hook 类型

| Hook | Claude 名称 | Cursor 名称 | 触发时机 | 用途 |
|------|-------------|-------------|----------|------|
| PreToolUse | `PreToolUse` | `preToolUse` | 工具执行前 | 验证、阻止 |
| PostToolUse | `PostToolUse` | `postToolUse` | 工具执行后 | 格式化、检查 |
| Stop | `Stop` | `stop` | 响应完成 | 验证、提醒 |

## 平台差异对比

| 差异点 | Claude Code | Cursor |
|--------|-------------|--------|
| 配置文件 | `.claude/settings.json` | `.cursor/hooks.json` |
| Hook 名称 | 大驼峰 (`PreToolUse`) | 小驼峰 (`preToolUse`) |
| 版本声明 | 无需 | 需要 `"version": 1` |
| 阻止操作退出码 | `process.exit(1)` | `process.exit(2)` |
| stop 输出到对话框 | `console.log(JSON.stringify({...}))` | `console.log(JSON.stringify({followup_message: '...'}))` |
| 防止循环触发 | 无需 | 需要 `loop_limit: 1` |
| 工具名称 | `Bash`, `Edit`, `Write` | `Shell`, `Edit`, `Write` |

## Claude 格式

```json
{
  "$schema": "https://json.schemastore.org/claude-code-settings.json",
  "hooks": {
    "PreToolUse": [{
      "matcher": "tool == \"Edit\" && tool_input.file_path matches \"\\.ts$\"",
      "hooks": [{"type": "command", "command": "..."}],
      "description": "..."
    }],
    "Stop": [{
      "matcher": "*",
      "hooks": [{"type": "command", "command": "..."}],
      "description": "..."
    }]
  }
}
```

## Cursor 格式

```json
{
  "version": 1,
  "hooks": {
    "preToolUse": [{
      "matcher": "Edit",
      "command": "...",
      "description": "..."
    }],
    "stop": [{
      "command": "...",
      "loop_limit": 1,
      "description": "..."
    }]
  }
}
```

## Matcher 语法

**Claude Code:**
```
tool == "Bash"                              # 匹配工具
tool == "Bash" && tool_input.command matches "npm"
tool == "Edit" && tool_input.file_path matches "\\.ts$"
*                                           # 匹配所有
```

**Cursor:**
```
"Shell"                                     # 匹配工具（简写）
"Edit"
"Write"
```

## 常用模式

### 阻止操作 (PreToolUse)

**Claude:**
```json
{
  "matcher": "tool == \"Write\" && tool_input.file_path matches \"\\.md$\"",
  "hooks": [{"type": "command", "command": "node -e \"process.exit(1)\""}],
  "description": "Block .md file creation"
}
```

**Cursor:**
```json
{
  "matcher": "Write",
  "command": "node -e \"process.exit(2)\"",
  "description": "Block .md file creation"
}
```

### Stop Hook 输出到对话框

**Claude:**
```json
{
  "matcher": "*",
  "hooks": [{
    "type": "command",
    "command": "node -e \"console.log(JSON.stringify({reminder:'提醒内容'}))\""
  }],
  "description": "Show reminder"
}
```

**Cursor:**
```json
{
  "command": "node -e \"console.log(JSON.stringify({followup_message:'提醒内容'}))\"",
  "loop_limit": 1,
  "description": "Show reminder in chat"
}
```

### 完整示例：文档更新提醒

**Claude (.claude/settings.json):**
```json
{
  "hooks": {
    "Stop": [{
      "matcher": "*",
      "hooks": [{
        "type": "command",
        "command": "node -e \"const{execSync}=require('child_process');try{const diff=execSync('git diff --name-only HEAD',{encoding:'utf8'});const code=diff.split('\\n').filter(f=>/\\.(js|ts)$/.test(f));if(code.length>0){console.log(JSON.stringify({reminder:'Code changed, consider /update-docs'}));}}catch(e){}\""
      }],
      "description": "Remind to update docs"
    }]
  }
}
```

**Cursor (.cursor/hooks.json):**
```json
{
  "version": 1,
  "hooks": {
    "stop": [{
      "command": "node -e \"const{execSync}=require('child_process');try{const diff=execSync('git diff --name-only HEAD',{encoding:'utf8'});const code=diff.split('\\n').filter(f=>/\\.(js|ts)$/.test(f));if(code.length>0){console.log(JSON.stringify({followup_message:'[提醒] 代码已修改，如需更新文档请使用 /update-docs'}));}else{console.log('{}');}}catch(e){console.log('{}');}\"",
      "loop_limit": 1,
      "description": "Remind to update docs"
    }]
  }
}
```

## 注意事项

1. **Cursor stop hook 会触发新对话**：`followup_message` 会作为用户消息自动提交，触发 AI 回复
2. **使用 loop_limit 防止无限循环**：Cursor 的 stop hook 必须设置 `loop_limit: 1`
3. **空输出处理**：Cursor 的 stop hook 在不需要输出时应返回 `{}`
4. **hooks 应集成到 bundles**：避免独立安装 hooks，应与相关 commands/skills 打包
