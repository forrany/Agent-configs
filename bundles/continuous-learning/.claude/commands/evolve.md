# /evolve - 进化 Instincts 为 Skills/Commands/Agents

分析已学习的 instincts，将相关的聚合为更高级的结构。

## 触发

运行 `/evolve` 分析并进化 instinct 集群。

## 进化规则

### → Command（用户主动调用）

当 instincts 描述用户会显式请求的动作：

- 多个 instincts 包含 "when user asks to..."
- Instincts 的触发条件像 "when creating a new X"
- Instincts 遵循可重复的序列

**示例**:
```
instincts:
  - new-table-step1: "when adding a database table, create migration"
  - new-table-step2: "when adding a database table, update schema"
  - new-table-step3: "when adding a database table, regenerate types"

→ 生成: /new-table command
```

### → Skill（自动触发）

当 instincts 描述应该自动发生的行为：

- 模式匹配触发
- 错误处理响应
- 代码风格强制

**示例**:
```
instincts:
  - prefer-functional: "when writing functions, prefer functional style"
  - use-immutable: "when modifying state, use immutable patterns"
  - avoid-classes: "when designing modules, avoid class-based design"

→ 生成: functional-patterns skill
```

### → Agent（需要深度/隔离）

当 instincts 描述复杂的多步骤过程，受益于隔离执行：

- 调试工作流
- 重构序列
- 研究任务

**示例**:
```
instincts:
  - debug-step1: "when debugging, first check logs"
  - debug-step2: "when debugging, isolate the failing component"
  - debug-step3: "when debugging, create minimal reproduction"
  - debug-step4: "when debugging, verify fix with test"

→ 生成: debugger agent
```

## 使用方式

```bash
/evolve                    # 分析所有 instincts 并建议进化
/evolve --domain testing   # 只进化 testing domain 的 instincts
/evolve --dry-run          # 预览将创建的内容，不实际创建
/evolve --threshold 5      # 要求 5+ 相关 instincts 才形成集群
/evolve --execute          # 实际创建进化后的结构
```

## 输出格式

```
🧬 Evolve Analysis
==================

Found 3 clusters ready for evolution:

## Cluster 1: Database Migration Workflow
Instincts: new-table-migration, update-schema, regenerate-types
Type: Command
Confidence: 85% (based on 12 observations)

Would create: /new-table command
Files:
  - ~/.claude/homunculus/evolved/commands/new-table.md

## Cluster 2: Functional Code Style
Instincts: prefer-functional, use-immutable, avoid-classes, pure-functions
Type: Skill
Confidence: 78% (based on 8 observations)

Would create: functional-patterns skill
Files:
  - ~/.claude/homunculus/evolved/skills/functional-patterns.md

## Cluster 3: Debugging Process
Instincts: debug-check-logs, debug-isolate, debug-reproduce, debug-verify
Type: Agent
Confidence: 72% (based on 6 observations)

Would create: debugger agent
Files:
  - ~/.claude/homunculus/evolved/agents/debugger.md

---
Run `/evolve --execute` to create these files.
```

## 处理流程

1. 读取所有 instincts（`~/.claude/homunculus/instincts/`）
2. 按以下维度分组：
   - Domain 相似性
   - Trigger pattern 重叠
   - Action 序列关系
3. 对于每个 3+ 相关 instincts 的集群：
   - 确定进化类型 (command/skill/agent)
   - 生成对应文件
   - 保存到 `~/.claude/homunculus/evolved/{commands,skills,agents}/`
4. 将进化后的结构链接回源 instincts

## 生成文件格式

### Command 格式
```markdown
---
name: new-table
description: Create a new database table with migration, schema update, and type generation
command: /new-table
evolved_from:
  - new-table-migration
  - update-schema
  - regenerate-types
---

# New Table Command

[基于聚合的 instincts 生成的内容]

## Steps
1. ...
2. ...
```

### Skill 格式
```markdown
---
name: functional-patterns
description: Enforce functional programming patterns
evolved_from:
  - prefer-functional
  - use-immutable
  - avoid-classes
---

# Functional Patterns Skill

[基于聚合的 instincts 生成的内容]
```

### Agent 格式
```markdown
---
name: debugger
description: Systematic debugging agent
model: sonnet
evolved_from:
  - debug-check-logs
  - debug-isolate
  - debug-reproduce
---

# Debugger Agent

[基于聚合的 instincts 生成的内容]
```

## 相关命令

| 命令 | 说明 |
|------|------|
| `/instinct-status` | 查看所有 instincts |
| `/learn` | 手动提取 patterns |
| `/instinct-export` | 导出 instincts |
