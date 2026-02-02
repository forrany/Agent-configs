#!/usr/bin/env node
/**
 * Continuous Learning - Session End Hook for Cursor
 * 
 * Cursor 版本的会话结束 hook
 * 功能与 Claude Code 版本相同，但路径引用适配 Cursor 结构
 */

const fs = require('fs');
const path = require('path');
const os = require('os');

// 简化的工具函数
function log(message) {
  console.log(message);
}

function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

function getDateString() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function expandPath(p) {
  if (p.startsWith('~')) {
    return path.join(os.homedir(), p.slice(1));
  }
  return p;
}

// 默认配置
const MIN_SESSION_LENGTH = 10;
const LEARNED_SKILLS_PATH = expandPath('~/.claude/skills/learned/');
const HOMUNCULUS_PATH = expandPath('~/.claude/homunculus/');

async function main() {
  try {
    // 确保目录存在
    ensureDir(LEARNED_SKILLS_PATH);
    ensureDir(HOMUNCULUS_PATH);
    
    // 获取会话信息
    const transcriptPath = process.env.CURSOR_TRANSCRIPT_PATH || process.env.CLAUDE_TRANSCRIPT_PATH || '';
    
    if (!transcriptPath) {
      process.exit(0);
    }
    
    // 尝试读取 transcript 获取消息数
    let messageCount = 0;
    try {
      if (fs.existsSync(transcriptPath)) {
        const content = fs.readFileSync(transcriptPath, 'utf8');
        const userMessages = (content.match(/"type"\s*:\s*"user"/g) || []).length;
        messageCount = userMessages;
      }
    } catch {
      // 无法读取 transcript
    }
    
    // 检查是否应该评估
    if (messageCount < MIN_SESSION_LENGTH) {
      process.exit(0);
    }
    
    // 统计已学习的内容
    let skillsCount = 0;
    let instinctsCount = 0;
    
    try {
      if (fs.existsSync(LEARNED_SKILLS_PATH)) {
        skillsCount = fs.readdirSync(LEARNED_SKILLS_PATH).filter(f => f.endsWith('.md')).length;
      }
    } catch {}
    
    try {
      const instinctsPath = path.join(HOMUNCULUS_PATH, 'instincts', 'personal');
      if (fs.existsSync(instinctsPath)) {
        instinctsCount = fs.readdirSync(instinctsPath).filter(f => f.endsWith('.md')).length;
      }
    } catch {}
    
    // 输出提示信息
    log(`[ContinuousLearning] 会话包含 ${messageCount} 条消息`);
    log(`[ContinuousLearning] 当前已学习: ${skillsCount} 个 skills, ${instinctsCount} 个 instincts`);
    log(`[ContinuousLearning] 如果本次会话有值得保存的 patterns，可以运行 /learn`);
    
  } catch (err) {
    // 静默处理错误
  }
  
  process.exit(0);
}

main().catch(() => {
  process.exit(0);
});
