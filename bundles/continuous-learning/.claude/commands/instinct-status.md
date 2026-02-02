# /instinct-status - 查看已学习的 Instincts

显示所有已学习的 instincts 及其置信度。

## 触发

运行 `/instinct-status` 查看当前学习状态。

## 功能

1. 列出所有 personal instincts（自动学习的）
2. 列出所有 inherited instincts（从他人导入的）
3. 显示每个 instinct 的置信度和 domain
4. 标识可能可以进化的 instinct 集群

## 输出格式

```
🧠 Instinct Status
==================

Personal Instincts (12):
| ID | Domain | Confidence | Trigger |
|----|--------|------------|---------|
| prefer-functional | code-style | 0.75 | when writing new functions |
| use-zod-validation | validation | 0.68 | when validating input |
| ...

Inherited Instincts (3):
| ID | Source | Confidence |
|----|--------|------------|
| test-first | team-defaults | 0.90 |
| ...

Evolution Candidates:
- code-style (4 instincts, avg 0.72) → could become skill
- debugging (5 instincts, avg 0.65) → could become agent

Use /evolve to turn instinct clusters into skills/commands/agents.
```

## 文件位置

- Personal: `~/.claude/homunculus/instincts/personal/`
- Inherited: `~/.claude/homunculus/instincts/inherited/`
- Evolved: `~/.claude/homunculus/evolved/{skills,commands,agents}/`

## 实现

读取并解析所有 instinct 文件，汇总状态信息。

```bash
# 底层实现（如果需要脚本执行）
find ~/.claude/homunculus/instincts -name "*.md" -exec cat {} \;
```

## 相关命令

| 命令 | 说明 |
|------|------|
| `/learn` | 手动提取 patterns 为 skill |
| `/evolve` | 将 instinct 集群进化为更高级结构 |
| `/instinct-export` | 导出 instincts 分享给他人 |
| `/instinct-import <file>` | 导入他人的 instincts |
