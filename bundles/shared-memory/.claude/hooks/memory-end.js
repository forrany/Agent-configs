#!/usr/bin/env node
/**
 * Memory SessionEnd Hook - 会话结束时提醒保存
 * 
 * 触发时机：会话结束
 * 功能：提醒用户保存重要进展
 */

const path = require('path');

// 使用本地 lib（相对于 .claude 目录）
const libPath = path.join(__dirname, '..', 'lib');
const { getSessionsMemoryDir } = require(path.join(libPath, 'memory'));
const { log, findFiles, getDateString, getWorkspaceRoot } = require(path.join(libPath, 'utils'));

async function main() {
  try {
    const workspace = getWorkspaceRoot();
    const sessionsDir = getSessionsMemoryDir(workspace);
    const today = getDateString();

    // 检查今天是否已经保存过记忆
    const todayMemories = findFiles(sessionsDir, `${today}-*.md`);
    
    if (todayMemories.length > 0) {
      // 今天已保存 - 不需要提醒
      process.exit(0);
    }

    // 今天没有保存 - 提醒用户
    log(`[Memory] 会话结束。如有重要进展，建议运行 /save-session 保存`);

  } catch (err) {
    // 静默处理错误
  }

  process.exit(0);
}

main().catch(() => {
  process.exit(0);
});
