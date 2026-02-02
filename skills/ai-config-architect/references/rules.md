# Rules 模板

## 用途

必须始终遵守的约束和标准。

## 平台路径

| 平台 | 全局 | 项目 |
|------|------|------|
| Claude | `~/.claude/rules/*.md` | `CLAUDE.md` 或 `.claude/rules/*.md` |
| Cursor | ❌ | `.cursor/rules/*.md` |

## 模板

```markdown
# [规则类别]

## [约束名称] (CRITICAL|HIGH|MEDIUM)

[简明描述]

### 正确示例
\`\`\`[language]
// ✅ 正确
\`\`\`

### 错误示例
\`\`\`[language]
// ❌ 错误
\`\`\`

## 检查清单
- [ ] 检查项
```

## 示例

```markdown
# Coding Style

## Immutability (CRITICAL)

ALWAYS create new objects, NEVER mutate:

\`\`\`javascript
// ❌ WRONG
user.name = name

// ✅ CORRECT
return { ...user, name }
\`\`\`

## File Size (HIGH)
- 200-400 lines typical
- 800 max
```

## 常见分类

| 文件 | 内容 |
|------|------|
| security.md | 禁止硬编码密钥 |
| coding-style.md | 不可变性、文件大小 |
| testing.md | 80% 覆盖率 |
| git-workflow.md | 提交格式 |
