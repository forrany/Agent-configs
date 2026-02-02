#!/usr/bin/env node
/**
 * Session Memory Start Hook for Cursor
 * 
 * Checks for recent session memory files and outputs a reminder.
 */

const fs = require('fs');
const path = require('path');

const MEMORY_DIR = path.join(process.cwd(), '.claude', 'memory', 'sessions');

function findRecentSessions(dir, maxAgeDays = 7) {
  if (!fs.existsSync(dir)) return [];
  
  const now = Date.now();
  const maxAge = maxAgeDays * 24 * 60 * 60 * 1000;
  
  return fs.readdirSync(dir)
    .filter(f => f.endsWith('.md'))
    .map(f => {
      const fullPath = path.join(dir, f);
      const stat = fs.statSync(fullPath);
      return { name: f, path: fullPath, mtime: stat.mtime.getTime() };
    })
    .filter(f => now - f.mtime < maxAge)
    .sort((a, b) => b.mtime - a.mtime);
}

function main() {
  const sessions = findRecentSessions(MEMORY_DIR);
  
  if (sessions.length > 0) {
    const latest = sessions[0];
    console.error(`【会话记忆提示 - 请在回复开头告知用户】`);
    console.error(`📝 检测到 ${sessions.length} 个最近的会话记忆`);
    console.error(`   最近: ${latest.path}`);
    console.error(`   💡 使用 /list-sessions 查看，/load-session 加载`);
  }
}

main();
