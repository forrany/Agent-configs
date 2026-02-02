#!/usr/bin/env node
/**
 * Memory PreCompact Hook - 上下文压缩前提醒
 * 
 * 触发时机：上下文即将压缩
 * 功能：提醒用户保存重要信息
 */

const path = require('path');

// 使用本地 lib（相对于 .claude 目录）
const libPath = path.join(__dirname, '..', 'lib');
const { getMemoryDir } = require(path.join(libPath, 'memory'));
const { log, appendFile, getWorkspaceRoot } = require(path.join(libPath, 'utils'));

async function main() {
  try {
    const workspace = getWorkspaceRoot();
    
    // 记录压缩事件
    const memoryDir = getMemoryDir(workspace);
    const logFile = path.join(memoryDir, 'compaction-log.txt');
    const timestamp = new Date().toISOString();
    
    try {
      appendFile(logFile, `[${timestamp}] Context compaction triggered\n`);
    } catch {
      // 忽略写入失败
    }

    // 提醒用户保存
    log(`[Memory] 上下文即将压缩，建议先 /save-session 保存关键进展`);

  } catch (err) {
    // 静默处理错误
  }

  process.exit(0);
}

main().catch(() => {
  process.exit(0);
});
