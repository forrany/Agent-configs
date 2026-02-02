---
name: save-session
description: 保存当前会话的关键信息到记忆文件，便于下次继续。
argument-hint: "[name]"
---

# Save Session Command

保存当前会话状态到记忆文件，便于下次继续工作。

## 用法

```
/save-session [name]
```

- **无参数**：使用默认名称 `session`，生成 `YYYY-MM-DD-session.md`
- **有参数**：使用指定名称，生成 `YYYY-MM-DD-<name>.md`

## 执行步骤

执行此命令时，请按以下步骤操作：

### 1. 分析当前会话

回顾本次对话历史，识别以下内容：

- 完成了哪些任务？
- 正在进行什么工作？
- 做出了哪些关键决策？为什么？
- 遇到了什么问题？如何解决的？
- 下次需要继续什么？
- 哪些文件是重要的上下文？

### 2. 生成记忆文件

使用以下模板生成内容：

```markdown
# 会话: <简短描述>

**日期**: YYYY-MM-DD HH:MM
**项目**: <项目名称>
**路径**: .claude/memory/sessions/YYYY-MM-DD-<name>.md
**会话ID**: <当前会话短ID>

## 已完成
- [具体完成的任务1]
- [具体完成的任务2]

## 进行中
- [任务] - 当前状态: [描述当前进度]

## 关键决策
- [决策1] - 原因: [为什么这样决定]
- [决策2] - 原因: [为什么这样决定]

## 遇到的问题
- [问题1] - 解决方案: [如何解决的]

## 下次继续
- [ ] 待办1
- [ ] 待办2

## 需要加载的文件
- `path/to/important/file.ts` - [为什么需要这个文件]

## 相关上下文
[任何额外的重要背景信息，比如特殊的项目约束、用户偏好等]
```

### 3. 保存文件

将生成的内容保存到：

```
.claude/memory/sessions/YYYY-MM-DD-<name>.md
```

如果目录不存在，先创建目录结构。

### 4. 确认保存

向用户确认保存成功，并提示如何引用：

```
✅ 会话已保存到：.claude/memory/sessions/2026-01-27-feature-auth.md

下次可以通过以下方式恢复：
- `/load-session feature-auth`
- `/load-session 1` (如果是最近的)
- 直接 `@.claude/memory/sessions/2026-01-27-feature-auth.md`
```

## 示例

### 用户调用

```
/save-session feature-auth
```

### AI 执行

1. 分析对话，发现本次会话：
   - 实现了用户认证模块
   - 选择了 JWT 方案而非 Session
   - 遇到了 token 刷新问题并解决
   - 还需要完成权限校验中间件

2. 生成并保存文件

3. 返回确认：

```
✅ 会话已保存到：.claude/memory/sessions/2026-01-27-feature-auth.md

本次记录了：
- ✓ 完成用户认证模块实现
- ✓ JWT vs Session 的技术决策
- ✓ Token 刷新问题的解决方案
- → 下次继续：权限校验中间件

下次可以用 `/load-session feature-auth` 或 `@.claude/memory/sessions/2026-01-27-feature-auth.md` 恢复上下文。
```

## 注意事项

1. **内容要精炼**：只记录关键信息，不要复制大段代码
2. **决策要说明原因**：不只记录"选了什么"，还要记录"为什么选"
3. **待办要具体**：不要写"继续开发"，要写"实现权限校验中间件"
4. **文件路径要准确**：确保引用的文件路径是正确的

## 相关命令

- `/load-session` - 加载之前保存的会话
- `/list-sessions` - 列出所有可用的会话记忆
