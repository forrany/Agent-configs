/**
 * Shared Memory - 记忆管理核心模块
 * 
 * 提供会话记忆的存储、检索、解析功能
 */

const fs = require('fs');
const path = require('path');
const {
  ensureDir,
  findFiles,
  readFile,
  writeFile,
  getDateString,
  getTimeString,
  getSessionIdShort,
  getWorkspaceRoot,
  getCurrentProject
} = require('./utils');

// 默认配置
const DEFAULT_CONFIG = {
  storage: {
    base_path: '.claude/memory/',
    sessions_dir: 'sessions/',
    context_file: 'context.md',
    max_session_age_days: 30,
    max_sessions_to_show: 10
  }
};

// ============== 路径管理 ==============

/**
 * 获取记忆基础目录
 */
function getMemoryDir(workspace) {
  const root = workspace || getWorkspaceRoot();
  return path.join(root, DEFAULT_CONFIG.storage.base_path);
}

/**
 * 获取会话记忆目录
 */
function getSessionsMemoryDir(workspace) {
  return path.join(getMemoryDir(workspace), DEFAULT_CONFIG.storage.sessions_dir);
}

/**
 * 获取项目上下文文件路径
 */
function getContextFile(workspace) {
  return path.join(getMemoryDir(workspace), DEFAULT_CONFIG.storage.context_file);
}

/**
 * 确保记忆目录存在
 */
function ensureMemoryDir(workspace) {
  ensureDir(getMemoryDir(workspace));
  ensureDir(getSessionsMemoryDir(workspace));
}

// ============== 文件名处理 ==============

/**
 * 生成会话文件名
 * @param {string} name - 会话名称
 * @returns {string} 格式: YYYY-MM-DD-<name>.md
 */
function generateSessionFilename(name) {
  const date = getDateString();
  const safeName = name
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fa5]+/g, '-')  // 支持中文
    .replace(/^-+|-+$/g, '');
  return `${date}-${safeName || 'session'}.md`;
}

/**
 * 解析会话文件名
 * @param {string} filename - 不含扩展名的文件名
 * @returns {{date: string, name: string}}
 */
function parseSessionFilename(filename) {
  const match = filename.match(/^(\d{4}-\d{2}-\d{2})-(.+)$/);
  if (match) {
    return { date: match[1], name: match[2] };
  }
  return { date: '', name: filename };
}

// ============== 记忆文件解析 ==============

/**
 * 解析记忆文件内容提取元数据
 * @param {string} filePath - 文件路径
 * @returns {object} 元数据
 */
function parseMemoryFile(filePath) {
  const content = readFile(filePath);
  if (!content) return {};

  const metadata = {
    title: '',
    project: '',
    sessionId: '',
    status: 'unknown',
    hasInProgress: false,
    hasTodos: false
  };

  // 提取标题
  const titleMatch = content.match(/^#\s+会话:\s*(.+)$/m);
  if (titleMatch) {
    metadata.title = titleMatch[1].trim();
  }

  // 提取项目
  const projectMatch = content.match(/\*\*项目\*\*:\s*(.+)$/m);
  if (projectMatch) {
    metadata.project = projectMatch[1].trim();
  }

  // 提取会话 ID
  const sessionIdMatch = content.match(/\*\*会话ID\*\*:\s*(.+)$/m);
  if (sessionIdMatch) {
    metadata.sessionId = sessionIdMatch[1].trim();
  }

  // 检查进行中项目
  metadata.hasInProgress = /##\s+进行中/.test(content) && 
    content.includes('- [') && 
    !/##\s+进行中\s*\n+(?:##|\*\*|$)/.test(content);

  // 检查待办事项
  metadata.hasTodos = /##\s+下次继续/.test(content) &&
    /- \[ \]/.test(content);

  // 判断状态
  if (metadata.hasInProgress || metadata.hasTodos) {
    metadata.status = '进行中';
  } else {
    metadata.status = '已完成';
  }

  return metadata;
}

// ============== 记忆列表 ==============

/**
 * 列出所有会话记忆文件
 * @param {object} options - { maxAge: days, limit: number, workspace: string }
 * @returns {Array} 记忆列表
 */
function listSessionMemories(options = {}) {
  const {
    maxAge = DEFAULT_CONFIG.storage.max_session_age_days,
    limit = DEFAULT_CONFIG.storage.max_sessions_to_show,
    workspace
  } = options;

  const sessionsDir = getSessionsMemoryDir(workspace);
  const files = findFiles(sessionsDir, '*.md', { maxAge });

  return files.slice(0, limit).map(file => {
    const filename = path.basename(file.path, '.md');
    const parsed = parseSessionFilename(filename);
    const metadata = parseMemoryFile(file.path);
    
    return {
      path: file.path,
      relativePath: `.claude/memory/sessions/${path.basename(file.path)}`,
      mtime: file.mtime,
      filename,
      ...parsed,
      ...metadata
    };
  });
}

/**
 * 获取最近的记忆
 */
function getLatestMemory(workspace) {
  const memories = listSessionMemories({ limit: 1, workspace });
  return memories.length > 0 ? memories[0] : null;
}

/**
 * 按名称查找记忆（模糊匹配）
 * @param {string} query - 查询（名称或序号）
 */
function findMemoryByName(query, workspace) {
  const memories = listSessionMemories({ workspace, limit: 100 });

  // 数字则按索引
  const num = parseInt(query, 10);
  if (!isNaN(num) && num > 0 && num <= memories.length) {
    return memories[num - 1];
  }

  // 模糊匹配
  const queryLower = query.toLowerCase();
  return memories.find(m => 
    m.name.toLowerCase().includes(queryLower) ||
    m.filename.toLowerCase().includes(queryLower) ||
    (m.title && m.title.toLowerCase().includes(queryLower))
  ) || null;
}

// ============== 记忆内容生成 ==============

/**
 * 生成记忆文件内容
 * @param {object} data - 记忆数据
 * @returns {string} Markdown 内容
 */
function generateMemoryContent(data) {
  const {
    title = '会话记录',
    project = getCurrentProject(),
    sessionId = getSessionIdShort(),
    completed = [],
    inProgress = [],
    decisions = [],
    problems = [],
    todos = [],
    filesToLoad = [],
    context = ''
  } = data;

  const date = getDateString();
  const time = getTimeString();
  const filename = generateSessionFilename(title);

  return `# 会话: ${title}

**日期**: ${date} ${time}
**项目**: ${project}
**路径**: .claude/memory/sessions/${filename}
**会话ID**: ${sessionId}

## 已完成
${completed.length > 0 ? completed.map(item => `- ${item}`).join('\n') : '- (无)'}

## 进行中
${inProgress.length > 0 ? inProgress.map(item => `- ${item}`).join('\n') : '- (无)'}

## 关键决策
${decisions.length > 0 ? decisions.map(item => `- ${item}`).join('\n') : '- (无)'}

## 遇到的问题
${problems.length > 0 ? problems.map(item => `- ${item}`).join('\n') : '- (无)'}

## 下次继续
${todos.length > 0 ? todos.map(item => `- [ ] ${item}`).join('\n') : '- [ ] (待定)'}

## 需要加载的文件
${filesToLoad.length > 0 ? filesToLoad.map(item => `- \`${item}\``).join('\n') : '- (无)'}

## 相关上下文
${context || '(无额外上下文)'}
`;
}

// ============== 记忆保存/加载 ==============

/**
 * 保存会话记忆
 * @param {object} data - 记忆数据
 * @param {string} [workspace] - 工作区路径
 */
function saveSessionMemory(data, workspace) {
  try {
    ensureMemoryDir(workspace);
    
    const content = generateMemoryContent(data);
    const filename = generateSessionFilename(data.title || 'session');
    const filePath = path.join(getSessionsMemoryDir(workspace), filename);
    
    writeFile(filePath, content);
    
    return {
      success: true,
      path: filePath,
      relativePath: `.claude/memory/sessions/${filename}`,
      filename
    };
  } catch (err) {
    return {
      success: false,
      error: err.message
    };
  }
}

/**
 * 加载会话记忆
 * @param {string} pathOrQuery - 文件路径、名称或索引
 */
function loadSessionMemory(pathOrQuery, workspace) {
  try {
    let filePath;
    
    // 直接路径
    if (pathOrQuery.endsWith('.md') && fs.existsSync(pathOrQuery)) {
      filePath = pathOrQuery;
    } else {
      // 按名称/索引查找
      const memory = findMemoryByName(pathOrQuery, workspace);
      if (!memory) {
        return { success: false, error: `未找到匹配的记忆文件: ${pathOrQuery}` };
      }
      filePath = memory.path;
    }

    const content = readFile(filePath);
    if (!content) {
      return { success: false, error: `无法读取文件: ${filePath}` };
    }

    const metadata = parseMemoryFile(filePath);
    
    return {
      success: true,
      path: filePath,
      relativePath: `.claude/memory/sessions/${path.basename(filePath)}`,
      content,
      metadata
    };
  } catch (err) {
    return { success: false, error: err.message };
  }
}

// ============== 状态检查 ==============

/**
 * 检查记忆目录状态
 */
function checkMemoryStatus(workspace) {
  const memoryDir = getMemoryDir(workspace);
  
  if (!fs.existsSync(memoryDir)) {
    return { exists: false, count: 0, latest: null };
  }

  const memories = listSessionMemories({ workspace, maxAge: 7 });
  
  return {
    exists: true,
    count: memories.length,
    latest: memories.length > 0 ? memories[0] : null
  };
}

// ============== 格式化输出 ==============

/**
 * 格式化记忆列表为表格
 */
function formatMemoriesList(memories) {
  if (memories.length === 0) {
    return '暂无会话记忆。使用 `/save-session <名称>` 保存当前会话。';
  }

  let output = '## 可用会话记忆\n\n';
  output += '| # | 日期 | 名称 | 状态 | 路径 |\n';
  output += '|---|------|------|------|------|\n';

  memories.forEach((m, idx) => {
    output += `| ${idx + 1} | ${m.date} | ${m.name} | ${m.status} | ${m.relativePath} |\n`;
  });

  output += '\n💡 使用方式：\n';
  output += '- `/load-session <#>` 或 `/load-session <名称>` 加载\n';
  output += '- 直接 `@.claude/memory/sessions/<文件名>` 引用\n';

  return output;
}

module.exports = {
  // 路径
  getMemoryDir,
  getSessionsMemoryDir,
  getContextFile,
  ensureMemoryDir,
  
  // 文件名
  generateSessionFilename,
  parseSessionFilename,
  
  // 解析
  parseMemoryFile,
  
  // 列表
  listSessionMemories,
  getLatestMemory,
  findMemoryByName,
  
  // 内容
  generateMemoryContent,
  
  // 操作
  saveSessionMemory,
  loadSessionMemory,
  checkMemoryStatus,
  
  // 格式化
  formatMemoriesList,
  
  // 配置
  DEFAULT_CONFIG
};
