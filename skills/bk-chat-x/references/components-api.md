# 组件 API 详细参考

## ChatInput 聊天输入框

### Props

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| modelValue | `string \| TagSchema` | - | 输入框的值，支持 v-model |
| cite | `string` | `''` | 引用内容，支持 v-model:cite |
| messageStatus | `MessageStatus` | - | 消息状态，控制发送按钮状态 |
| placeholder | `string` | 见下方 | 输入框占位符 |
| prompts | `string[]` | `[]` | Prompt 列表，输入 `/` 触发 |
| resources | `IAiSlashMenuItem[]` | `[]` | 资源列表，输入 `@` 触发 |
| shortcuts | `Shortcut[]` | `[]` | 快捷指令列表 |
| shortcutId | `string` | - | 当前选中的快捷指令 ID |
| onSendMessage | `(value: string, docSchema: TagSchema) => Promise<void>` | - | 发送消息回调 |
| onStopSending | `() => Promise<void>` | - | 停止发送回调 |

**默认占位符：**
```
输入 "/" 唤出 Prompt
输入 "@" 唤出工具
通过 Shift + Enter 进行换行输入
```

### Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| select-shortcut | `(shortcut: Shortcut, text?: string)` | 选择快捷指令 |
| delete-shortcut | - | 删除当前快捷指令 |

### Slots

| 插槽名 | 说明 |
|--------|------|
| top | 输入框容器顶部 |
| input-header | 输入框头部，默认显示引用 |
| attachment | 附件区域 |
| send-icon | 发送按钮图标 |

### 键盘快捷键

| 快捷键 | 说明 |
|--------|------|
| `Enter` | 发送消息 |
| `Shift + Enter` | 换行 |
| `/` | 唤出 Prompt 列表 |
| `@` | 唤出资源列表 |
| `↑` / `↓` | 菜单导航 |
| `Esc` | 关闭菜单 |

---

## MessageContainer 消息容器

### Props

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| messages | `Message[]` | - | **必填**，消息列表 |
| messageStatus | `MessageStatus` | - | 当前消息状态 |
| enableSelection | `boolean` | `false` | 是否启用多选模式 |
| onAgentAction | `(tool: IToolBtn) => Promise<string[] \| void>` | - | AI 消息工具操作回调 |
| onUserAction | `(tool: IToolBtn) => Promise<void>` | - | 用户消息工具操作回调 |

### v-model

| 属性名 | 类型 | 说明 |
|--------|------|------|
| selectedMessages | `Message[]` | 选中的消息列表 |

### Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| stopStreaming | - | 点击停止按钮 |

### Slots

| 插槽名 | 参数 | 说明 |
|--------|------|------|
| default | `{ message: Message }` | 自定义消息渲染 |

### 消息分组规则

- 连续的 AI 消息（Assistant、Reasoning、Tool）分为一组
- 每个用户消息单独一组
- 启用多选时，选中用户消息会自动关联 AI 回复

---

## MessageRender 消息渲染器

### Props

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| message | `Partial<Message>` | - | **必填**，消息对象 |
| onAction | `(tool: IToolBtn) => Promise<void>` | - | 工具操作回调 |

### Slots

| 插槽名 | 参数 | 说明 |
|--------|------|------|
| default | `{ content: string, status: MessageStatus }` | 自定义 Assistant 消息内容 |

### 消息类型映射

| MessageRole | 渲染组件 |
|-------------|----------|
| `User` | UserMessage |
| `Assistant` | AssistantMessage |
| `Reasoning` | ReasoningMessage |
| `Tool` | ToolMessage |
| `Info` | InfoMessage |
| `Activity` | ActivityMessage |

---

## ContentRender 内容渲染器

### Props

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| content | `string \| Record<string, unknown>[]` | - | **必填**，内容 |
| status | `MessageStatus` | - | 消息状态 |
| type | `ContentType` | - | 内容类型 |

### 内容类型

| 类型 | 条件 | 渲染组件 |
|------|------|----------|
| Text | `typeof content === 'string'` | MarkdownContent |
| Reference | `Array.isArray(content)` | ReferenceContent |

### Markdown 支持

- **基础语法**：标题、加粗、斜体、链接、图片
- **扩展语法**：表格、任务列表
- **代码高亮**：支持 180+ 种语言
- **LaTeX 公式**：`$...$` 行内，`$$...$$` 块级
- **Mermaid 图表**：流程图、时序图、甘特图

---

## AiSelection AI 划词选择

### Props

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| visible | `boolean` | - | 控制显示 (v-model:visible) |
| shortcuts | `Shortcut[]` | `[{ id: 'ask-whale', name: '问问小鲸' }]` | 快捷指令列表 |
| maxShortcutCount | `number` | `3` | 最多显示数量 |
| offset | `number` | `10` | 弹窗垂直间距 |

### Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| selectShortcut | `(shortcut: Shortcut, text: string)` | 选择快捷指令 |
| selectionChange | `(text: string)` | 选区文本变化 |

### Slots

| 插槽名 | 参数 | 说明 |
|--------|------|------|
| default | `{ shortcuts: Shortcut[] }` | 自定义弹窗内容 |

---

## ShortcutRender 快捷指令表单

### Props

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| name | `string` | - | 快捷指令名称 |
| components | `ShortcutComponent[]` | - | 表单组件配置 |
| formModel | `Record<string, unknown>` | - | 表单初始值 |
| description | `string` | - | 描述 |

### Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| close | - | 点击关闭按钮 |
| submit | `(formModel: Record<string, unknown>)` | 表单提交 |

---

## ShortcutBtns 快捷指令按钮组

### Props

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| shortcuts | `Shortcut[]` | - | 快捷指令列表 |

### Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| selectShortcut | `(shortcut: Shortcut)` | 选择快捷指令 |

---

## 类型定义

### Message 消息

```typescript
interface BaseMessage<T extends MessageType, C = string> {
  id: string;                    // 客户端唯一 ID
  messageId: number | string;    // 服务端返回 ID
  role: T;                       // 消息角色
  content: C;                    // 消息内容
  status: MessageStatus;         // 消息状态
  name?: string;                 // 名称
  property?: {
    extra?: {
      cite: string | { title: string; data: { key: string; value: string }[] };
      command: string;
      context: Record<string, any>[];
      shortcut?: Shortcut;
    };
  };
}

// 具体消息类型
type UserMessage = BaseMessage<MessageRole.User, InputContent[] | string>;

interface AssistantMessage extends BaseMessage<MessageRole.Assistant> {
  toolCalls?: ToolCall[];
}

interface ReasoningMessage extends BaseMessage<MessageRole.Reasoning, string[]> {
  duration?: number;  // 推理耗时 (毫秒)
}

interface ToolMessage extends BaseMessage<MessageRole.Tool, string> {
  toolCallId: string;  // 对应 toolCalls[].id
  duration: number;    // 执行耗时
  error?: string;
}

interface ActivityMessage extends BaseMessage<MessageRole.Activity, Record<string, unknown>[]> {
  activityType: string;
}

type InfoMessage = BaseMessage<MessageRole.Info, string>;
```

### ToolCall 工具调用

```typescript
type ToolCall = {
  id: string;
  type: MessageContentType.Function;
  function: {
    name: string;
    arguments: string;
    description?: string;
  };
};
```

### IToolBtn 工具按钮

```typescript
interface IToolBtn {
  id: 'copy' | 'cite' | 'rebuild' | 'share' | 'like' | 'unlike' | 'edit' | 'delete';
  name: string;
  description: string;
}
```

### TagSchema 输入标签结构

```typescript
type TagSchema = Array<Array<{
  type: 'text' | 'tag';
  text?: string;
  data?: {
    type: string;
    label: string;
    value: string;
  };
}>>;
```

### IAiSlashMenuItem 资源菜单项

```typescript
interface IAiSlashMenuItem {
  id: string;
  name: string;
  type: string;
  [key: string]: any;
}
```

---

## 常量

```typescript
// 默认 AI 消息工具
const CONST_MESSAGE_TOOLS: IToolBtn[] = [
  { id: 'copy', name: '复制', description: '复制' },
  { id: 'cite', name: '引用', description: '引用' },
  { id: 'rebuild', name: '重新生成', description: '重新生成' },
  { id: 'share', name: '分享', description: '分享' },
];

// 默认用户消息工具
const CONST_USER_MESSAGE_TOOLS: IToolBtn[] = [
  { id: 'copy', name: '复制', description: '复制' },
  { id: 'cite', name: '引用', description: '引用' },
  { id: 'edit', name: '编辑', description: '编辑' },
  { id: 'delete', name: '删除', description: '删除' },
];

// 反馈工具
const CONST_UPDATE_TOOLS: IToolBtn[] = [
  { id: 'like', name: '点赞', description: '点赞' },
  { id: 'unlike', name: '不满意', description: '不满意' },
  { id: 'delete', name: '删除', description: '删除' },
];

// Z-Index 层级
const CHAT_Z_INDEX = 9999;
const EDITOR_Z_INDEX = 10000;
const EDITOR_MENU_Z_INDEX = 10001;
const SHORTCUT_MENU_Z_INDEX = 10002;
const SELECTION_Z_INDEX = 10003;
```
