# Review Bundle

代码审查全套配置包，提供代码质量和安全审查的完整支持。

## 包含内容

- **Command**: `/code-review` - 代码审查命令，检查质量和安全问题
- **Skill**: `security-review` - 安全审查检查清单和最佳实践
- **Agent**: `code-reviewer` - 代码审查专家子代理
- **Agent**: `security-reviewer` - 安全审查专家子代理

## 使用方式

```bash
# 安装 Review bundle
npx agent-configs install review-bundle

# 或单独安装
npx agent-configs install code-review
npx agent-configs install security-review
npx agent-configs install code-reviewer
npx agent-configs install security-reviewer
```

## 审查检查项

### 安全检查（CRITICAL）
- 硬编码凭证、API 密钥
- SQL 注入漏洞
- XSS 漏洞
- 缺少输入验证

### 代码质量（HIGH）
- 函数过长（>50 行）
- 文件过大（>800 行）
- 嵌套过深（>4 层）
- 缺少错误处理
- console.log 语句

## 相关命令

- `/code-review` - 执行代码审查
- `/plan` - 规划实现方案
