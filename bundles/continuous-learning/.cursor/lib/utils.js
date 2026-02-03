/**
 * Continuous Learning - 自包含工具函数库 (Cursor 版本)
 *
 * 这个文件包含所有需要的工具函数，不依赖任何外部模块。
 * 可以直接复制整个 .cursor 目录到任何项目使用。
 */

const fs = require('fs');
const path = require('path');
const os = require('os');
const { execSync } = require('child_process');

// ============== 平台检测 ==============

const isWindows = process.platform === 'win32';

// ============== 目录工具 ==============

/**
 * 确保目录存在（递归创建）
 */
function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
  return dirPath;
}

// ============== 日期时间工具 ==============

/**
 * 获取当前日期 YYYY-MM-DD 格式
 */
function getDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * 获取当前时间 HH:MM:SS 格式
 */
function getTimeString() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  return `${hours}:${minutes}:${seconds}`;
}

/**
 * 获取 ISO 时间戳
 */
function getTimestamp() {
  return new Date().toISOString();
}

/**
 * 获取短会话 ID（从环境变量）
 */
function getSessionIdShort(fallback = 'default') {
  // Cursor 可能使用不同的环境变量
  const sessionId = process.env.CURSOR_SESSION_ID || process.env.CLAUDE_SESSION_ID;
  if (!sessionId || sessionId.length === 0) {
    return fallback;
  }
  return sessionId.slice(-8);
}

// ============== 文件操作 ==============

/**
 * 安全读取文件
 */
function readFile(filePath) {
  try {
    return fs.readFileSync(filePath, 'utf8');
  } catch {
    return null;
  }
}

/**
 * 写入文件（自动创建目录）
 */
function writeFile(filePath, content) {
  ensureDir(path.dirname(filePath));
  fs.writeFileSync(filePath, content, 'utf8');
}

/**
 * 追加到文件
 */
function appendFile(filePath, content) {
  ensureDir(path.dirname(filePath));
  fs.appendFileSync(filePath, content, 'utf8');
}

/**
 * 追加 JSON 行到 jsonl 文件
 */
function appendJsonl(filePath, data) {
  ensureDir(path.dirname(filePath));
  fs.appendFileSync(filePath, JSON.stringify(data) + '\n', 'utf8');
}

/**
 * 读取 jsonl 文件
 */
function readJsonl(filePath) {
  const content = readFile(filePath);
  if (!content) return [];

  return content
    .split('\n')
    .filter(line => line.trim())
    .map(line => {
      try {
        return JSON.parse(line);
      } catch {
        return null;
      }
    })
    .filter(Boolean);
}

/**
 * 获取文件大小 (MB)
 */
function getFileSizeMB(filePath) {
  try {
    const stats = fs.statSync(filePath);
    return stats.size / (1024 * 1024);
  } catch {
    return 0;
  }
}

/**
 * 查找匹配的文件
 * @param {string} dir - 目录
 * @param {string} pattern - 文件模式 (如 "*.md")
 * @param {object} options - { maxAge: days }
 */
function findFiles(dir, pattern, options = {}) {
  const { maxAge = null } = options;
  const results = [];

  if (!fs.existsSync(dir)) {
    return results;
  }

  const regexPattern = pattern
    .replace(/\./g, '\\.')
    .replace(/\*/g, '.*')
    .replace(/\?/g, '.');
  const regex = new RegExp(`^${regexPattern}$`);

  try {
    const entries = fs.readdirSync(dir, { withFileTypes: true });

    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);

      if (entry.isFile() && regex.test(entry.name)) {
        const stats = fs.statSync(fullPath);

        if (maxAge !== null) {
          const ageInDays = (Date.now() - stats.mtimeMs) / (1000 * 60 * 60 * 24);
          if (ageInDays <= maxAge) {
            results.push({ path: fullPath, mtime: stats.mtimeMs });
          }
        } else {
          results.push({ path: fullPath, mtime: stats.mtimeMs });
        }
      }
    }
  } catch {
    // 忽略权限错误
  }

  // 按修改时间倒序排列
  results.sort((a, b) => b.mtime - a.mtime);

  return results;
}

// ============== 日志输出 ==============

/**
 * 输出到 stdout（Cursor Hook 需要 JSON 格式通过 stdout）
 */
function log(message) {
  console.log(message);
}

/**
 * 输出到 stderr（调试信息）
 */
function debug(message) {
  console.error(message);
}

// ============== 工作区检测 ==============

/**
 * 获取工作区根目录
 */
function getWorkspaceRoot() {
  // 优先使用 Cursor 提供的工作区目录
  if (process.env.CURSOR_WORKSPACE_DIR) {
    return process.env.CURSOR_WORKSPACE_DIR;
  }

  // 兼容 Claude Code 环境变量
  if (process.env.CLAUDE_PROJECT_DIR) {
    return process.env.CLAUDE_PROJECT_DIR;
  }

  // 尝试 git 根目录
  try {
    const gitRoot = execSync('git rev-parse --show-toplevel', {
      encoding: 'utf8',
      stdio: ['pipe', 'pipe', 'pipe']
    }).trim();
    if (gitRoot) return gitRoot;
  } catch {
    // 不是 git 仓库
  }

  // 回退到 PWD 或 cwd
  return process.env.PWD || process.cwd();
}

/**
 * 获取当前项目名称
 */
function getCurrentProject(workspace) {
  const root = workspace || getWorkspaceRoot();
  return path.basename(root);
}

/**
 * 获取用户主目录
 */
function getHomeDir() {
  return os.homedir();
}

/**
 * 展开路径中的 ~
 */
function expandPath(p) {
  if (p.startsWith('~')) {
    return path.join(getHomeDir(), p.slice(1));
  }
  return p;
}

// ============== 字符串工具 ==============

/**
 * 将字符串转换为安全的文件名
 */
function toSafeFilename(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fa5]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * 截断字符串
 */
function truncate(str, maxLength) {
  if (!str || str.length <= maxLength) return str;
  return str.slice(0, maxLength) + '...';
}

module.exports = {
  // 平台
  isWindows,

  // 目录
  ensureDir,

  // 日期时间
  getDateString,
  getTimeString,
  getTimestamp,
  getSessionIdShort,

  // 文件
  readFile,
  writeFile,
  appendFile,
  appendJsonl,
  readJsonl,
  getFileSizeMB,
  findFiles,

  // 日志
  log,
  debug,

  // 工作区
  getWorkspaceRoot,
  getCurrentProject,
  getHomeDir,
  expandPath,

  // 字符串
  toSafeFilename,
  truncate
};
