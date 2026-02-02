# 完整示例

## AI 聊天页面完整实现

```vue
<template>
  <div class="chat-page">
    <!-- 快捷指令 (空消息时显示) -->
    <ShortcutBtns
      v-if="messages.length === 0"
      :shortcuts="shortcuts"
      @select-shortcut="handleSelectShortcut"
    />
    
    <!-- 消息列表 -->
    <MessageContainer
      v-else
      :messages="messages"
      :message-status="messageStatus"
      :on-agent-action="handleAgentAction"
      :on-user-action="handleUserAction"
      @stop-streaming="handleStopStreaming"
    />
    
    <!-- 快捷指令表单 (与 ChatInput 互斥) -->
    <ShortcutRender
      v-if="selectedShortcut?.components?.length"
      v-bind="selectedShortcut"
      @close="handleCloseShortcut"
      @submit="handleSubmitShortcut"
    />
    
    <!-- 输入框 -->
    <ChatInput
      v-else
      v-model="userInput"
      v-model:cite="citeContent"
      :message-status="messageStatus"
      :shortcuts="shortcuts"
      :shortcut-id="selectedShortcut?.id"
      :on-send-message="handleSendMessage"
      :on-stop-sending="handleStopSending"
      @select-shortcut="handleSelectShortcut"
      @delete-shortcut="handleDeleteShortcut"
    />
    
    <!-- 划词选择 -->
    <AiSelection
      v-model:visible="aiSelectionVisible"
      :shortcuts="shortcuts"
      @select-shortcut="handleSelectShortcut"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import {
  ChatInput,
  MessageContainer,
  ShortcutBtns,
  ShortcutRender,
  AiSelection,
  MessageRole,
  MessageStatus,
  type Message,
  type Shortcut,
  type IToolBtn,
  type TagSchema,
} from '@blueking/chat-x';

// 状态
const messages = ref<Message[]>([]);
const userInput = ref<string | TagSchema>('');
const citeContent = ref('');
const messageStatus = ref(MessageStatus.Complete);
const selectedShortcut = ref<Shortcut | null>(null);
const aiSelectionVisible = ref(false);

// 快捷指令配置
const shortcuts = ref<Shortcut[]>([
  { id: 'ask', name: '问问小鲸' },
  {
    id: 'translate',
    name: '翻译',
    components: [
      {
        type: 'select',
        key: 'targetLang',
        name: '目标语言',
        props: { options: [{ label: '英文', value: 'en' }] }
      },
      { type: 'textarea', key: 'content', name: '内容', fillBack: true }
    ]
  },
]);

// 发送消息
const handleSendMessage = async (value: string, docSchema: TagSchema) => {
  if (!value.trim()) return;
  
  const userMsgId = Date.now().toString();
  const assistantMsgId = (Date.now() + 1).toString();
  
  // 添加用户消息
  messages.value.push({
    id: userMsgId,
    messageId: userMsgId,
    role: MessageRole.User,
    content: value,
    status: MessageStatus.Complete,
    property: citeContent.value ? { extra: { cite: citeContent.value } } : undefined,
  });
  
  // 清空输入
  userInput.value = '';
  citeContent.value = '';
  
  // 添加 AI 消息占位
  messages.value.push({
    id: assistantMsgId,
    messageId: assistantMsgId,
    role: MessageRole.Assistant,
    content: '',
    status: MessageStatus.Pending,
  });
  
  messageStatus.value = MessageStatus.Streaming;
  
  try {
    // 调用 AI API 并流式更新
    const response = await callAIAPI(value);
    const lastMsg = messages.value[messages.value.length - 1];
    
    for await (const chunk of response) {
      lastMsg.content += chunk;
      lastMsg.status = MessageStatus.Streaming;
    }
    
    lastMsg.status = MessageStatus.Complete;
    messageStatus.value = MessageStatus.Complete;
  } catch (error) {
    const lastMsg = messages.value[messages.value.length - 1];
    lastMsg.status = MessageStatus.Error;
    lastMsg.content = '请求失败，请重试';
    messageStatus.value = MessageStatus.Error;
  }
};

// 停止发送
const handleStopSending = async () => {
  messageStatus.value = MessageStatus.Stop;
  const lastMsg = messages.value[messages.value.length - 1];
  if (lastMsg) lastMsg.status = MessageStatus.Stop;
};

// 停止流式
const handleStopStreaming = () => {
  handleStopSending();
};

// AI 消息操作
const handleAgentAction = async (tool: IToolBtn) => {
  if (tool.id === 'like') return ['回答准确', '信息全面'];
  if (tool.id === 'unlike') return ['信息错误', '回答不相关'];
};

// 用户消息操作
const handleUserAction = async (tool: IToolBtn) => {
  console.log('用户操作:', tool.id);
};

// 快捷指令
const handleSelectShortcut = (shortcut: Shortcut, text?: string) => {
  selectedShortcut.value = shortcut;
  if (text) userInput.value = text;
};

const handleDeleteShortcut = () => {
  selectedShortcut.value = null;
};

const handleCloseShortcut = () => {
  selectedShortcut.value = null;
};

const handleSubmitShortcut = (formModel: Record<string, unknown>) => {
  console.log('提交:', formModel);
  selectedShortcut.value = null;
};

// 模拟 AI API
async function* callAIAPI(prompt: string) {
  const response = `这是对 "${prompt}" 的回复`;
  for (const char of response) {
    await new Promise(r => setTimeout(r, 30));
    yield char;
  }
}
</script>

<style scoped>
.chat-page {
  display: flex;
  flex-direction: column;
  height: 100vh;
  padding: 16px;
}
</style>
```

## 流式消息处理

```typescript
// 创建流式消息
const createStreamMessage = () => {
  const msgId = Date.now().toString();
  
  messages.value.push({
    id: msgId,
    messageId: msgId,
    role: MessageRole.Assistant,
    content: '',
    status: MessageStatus.Pending,
  });
  
  return messages.value[messages.value.length - 1];
};

// 更新流式消息
const updateStreamMessage = (msg: Message, chunk: string) => {
  msg.content += chunk;
  msg.status = MessageStatus.Streaming;
};

// 完成流式消息
const completeStreamMessage = (msg: Message) => {
  msg.status = MessageStatus.Complete;
  messageStatus.value = MessageStatus.Complete;
};

// 使用示例
const streamMessage = createStreamMessage();
messageStatus.value = MessageStatus.Streaming;

for await (const chunk of aiStream) {
  updateStreamMessage(streamMessage, chunk);
}

completeStreamMessage(streamMessage);
```

## 推理过程消息

```typescript
// 添加推理消息
messages.value.push({
  id: 'reasoning-1',
  messageId: 'reasoning-1',
  role: MessageRole.Reasoning,
  content: [
    '分析用户问题...',
    '检索相关知识...',
    '组织回答内容...',
  ],
  status: MessageStatus.Complete,
  duration: 3500,  // 推理耗时 (毫秒)
});
```

## 工具调用消息

```typescript
// AI 消息带工具调用
messages.value.push({
  id: 'assistant-1',
  messageId: 'assistant-1',
  role: MessageRole.Assistant,
  content: '我来帮你查询天气...',
  status: MessageStatus.Complete,
  toolCalls: [
    {
      id: 'call_weather',
      type: MessageContentType.Function,
      function: {
        name: 'get_weather',
        arguments: '{"city": "北京"}',
        description: '查询天气',
      },
    },
  ],
});

// 工具调用结果
messages.value.push({
  id: 'tool-1',
  messageId: 'tool-1',
  role: MessageRole.Tool,
  content: '{"temperature": 25, "weather": "晴天"}',
  status: MessageStatus.Complete,
  toolCallId: 'call_weather',
  duration: 1200,
});
```

## 引用消息

```typescript
// 用户消息带引用
messages.value.push({
  id: 'user-1',
  messageId: 'user-1',
  role: MessageRole.User,
  content: '解释一下这段话',
  status: MessageStatus.Complete,
  property: {
    extra: {
      cite: '这里是引用的文本内容...',
      // 或结构化引用
      // cite: {
      //   title: '引用标题',
      //   type: 'structured',
      //   data: [
      //     { key: '来源', value: 'xxx文档' },
      //   ],
      // },
    },
  },
});
```

## 自定义消息类型

```typescript
// 1. 声明自定义消息类型
declare global {
  interface AIBluekingMessageMap {
    flow: BaseMessage<'flow', FlowContent>;
    chart: BaseMessage<'chart', ChartData>;
  }
}

// 2. 创建自定义消息组件
// FlowMessage.vue
<template>
  <div class="flow-message">
    <div v-for="step in content.steps" :key="step.id">
      {{ step.name }}
    </div>
  </div>
</template>

// 3. 在 MessageContainer 中使用
<MessageContainer :messages="messages">
  <template #default="{ message }">
    <FlowMessage v-if="message.role === 'flow'" :content="message.content" />
    <ChartMessage v-else-if="message.role === 'chart'" :content="message.content" />
    <MessageRender v-else :message="message" />
  </template>
</MessageContainer>
```

## 消息多选导出

```typescript
// 启用多选
const enableSelection = ref(true);
const selectedMessages = ref<Message[]>([]);

// 导出选中消息
const exportMessages = () => {
  const exportData = selectedMessages.value.map(msg => ({
    role: msg.role,
    content: msg.content,
    timestamp: msg.messageId,
  }));
  
  // 下载为 JSON
  const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'chat-export.json';
  a.click();
};
```
