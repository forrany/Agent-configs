---
name: list-sessions
description: 列出所有可用的会话记忆，支持按时间筛选。
argument-hint: "[--all|--days <n>]"
---

# List Sessions Command

列出当前项目中所有可用的会话记忆。

## 用法

```
/list-sessions [options]
```

### 参数选项

- **无参数**：显示最近 10 条记忆
- `--all`：显示所有记忆（不限数量）
- `--days <n>`：只显示最近 n 天的记忆

## 执行步骤

### 1. 扫描记忆目录

读取 `.claude/memory/sessions/` 目录下的所有 `.md` 文件。

### 2. 解析元数据

对每个文件，提取：
- 日期（从文件名）
- 名称（从文件名）
- 状态（从内容解析：进行中/已完成）
- 相对路径

### 3. 按时间排序

按修改时间倒序排列（最新的在前）。

### 4. 生成列表

输出格式化的表格。

## 输出格式

```
## 可用会话记忆

| # | 日期 | 名称 | 状态 | 路径 |
|---|------|------|------|------|
| 1 | 2026-01-27 | feature-auth | 进行中 | .claude/memory/sessions/2026-01-27-feature-auth.md |
| 2 | 2026-01-26 | bug-fix-login | 已完成 | .claude/memory/sessions/2026-01-26-bug-fix-login.md |
| 3 | 2026-01-25 | refactor-api | 已完成 | .claude/memory/sessions/2026-01-25-refactor-api.md |
| 4 | 2026-01-24 | setup-project | 已完成 | .claude/memory/sessions/2026-01-24-setup-project.md |

💡 使用方式：
- `/load-session <#>` 或 `/load-session <名称>` 加载
- 直接 `@.claude/memory/sessions/<文件名>` 引用
```

## 示例

### 示例 1：默认列表

```
用户: /list-sessions

AI: ## 可用会话记忆

| # | 日期 | 名称 | 状态 | 路径 |
|---|------|------|------|------|
| 1 | 2026-01-27 | feature-auth | 进行中 | .claude/memory/sessions/2026-01-27-feature-auth.md |
| 2 | 2026-01-26 | bug-fix-login | 已完成 | .claude/memory/sessions/2026-01-26-bug-fix-login.md |

💡 使用方式：
- `/load-session 1` 或 `/load-session feature-auth` 加载
- 直接 `@.claude/memory/sessions/2026-01-27-feature-auth.md` 引用
```

### 示例 2：筛选最近 3 天

```
用户: /list-sessions --days 3

AI: ## 最近 3 天的会话记忆

| # | 日期 | 名称 | 状态 | 路径 |
|---|------|------|------|------|
| 1 | 2026-01-27 | feature-auth | 进行中 | .claude/memory/sessions/2026-01-27-feature-auth.md |
| 2 | 2026-01-26 | bug-fix-login | 已完成 | .claude/memory/sessions/2026-01-26-bug-fix-login.md |
| 3 | 2026-01-25 | refactor-api | 已完成 | .claude/memory/sessions/2026-01-25-refactor-api.md |

💡 使用方式：
- `/load-session <#>` 或 `/load-session <名称>` 加载
- 直接 `@.claude/memory/sessions/<文件名>` 引用
```

### 示例 3：无记忆

```
用户: /list-sessions

AI: 暂无会话记忆。

使用 `/save-session <名称>` 保存当前会话，便于下次继续。
```

## 状态判断逻辑

- **进行中**：文件中包含未完成的待办项（`- [ ]`）或"进行中"部分有内容
- **已完成**：没有未完成的待办项

## 注意事项

1. **只显示当前项目的记忆**：不会显示其他项目的记忆文件
2. **路径可直接引用**：表格中的路径可以直接用 `@` 引用
3. **默认限制数量**：避免列表过长，默认最多显示 10 条
4. **按时间排序**：最新的记忆排在最前面

## 相关命令

- `/save-session` - 保存当前会话
- `/load-session` - 加载指定会话记忆
