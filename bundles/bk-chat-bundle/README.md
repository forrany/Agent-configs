# BK Chat Bundle

蓝鲸智云 AI Chat 开发配置包，提供 AI 对话功能开发的完整支持。

## 包含内容

- **Skill**: `bk-chat-helper` - 蓝鲸 AI Chat SDK（业务逻辑层）
  - 会话管理
  - 消息管理
  - 流式响应
  - Agent 集成

- **Skill**: `bk-chat-x` - 蓝鲸 AI Chat UI 组件库
  - ChatInput 聊天输入框
  - MessageContainer 消息容器
  - ShortcutBtns 快捷指令
  - AiSelection AI 划词选择

## 使用方式

```bash
# 安装 BK Chat bundle（推荐）
npx agent-configs install bk-chat-bundle

# 或单独安装
npx agent-configs install bk-chat-helper
npx agent-configs install bk-chat-x
```

## 重要说明

这两个 skill 必须配合使用：
- `bk-chat-helper` 负责业务逻辑和 API 调用
- `bk-chat-x` 负责 UI 渲染

当开发 AI 小鲸、智能体、AI 聊天功能时，应同时参考这两个 skill。

## 快速开始

```bash
# 安装依赖
pnpm add @blueking/chat-helper @blueking/chat-x
```

```typescript
import { useChatHelper } from '@blueking/chat-helper';
import { ChatInput, MessageContainer } from '@blueking/chat-x';
```
