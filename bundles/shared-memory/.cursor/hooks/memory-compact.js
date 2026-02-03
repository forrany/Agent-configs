#!/usr/bin/env node
/**
 * Memory PreCompact Hook for Cursor
 *
 * 触发时机：上下文即将压缩
 * 功能：提醒用户保存重要信息
 *
 * Cursor hooks 通过 stdout 输出 JSON 格式
 */

const path = require('path');

// 使用本地 lib（相对于 .cursor 目录）
const libPath = path.join(__dirname, '..', 'lib');
const { getMemoryDir } = require(path.join(libPath, 'memory'));
const { appendFile, getWorkspaceRoot } = require(path.join(libPath, 'utils'));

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

    // 通过 systemMessage 提醒用户保存
    console.log(JSON.stringify({
      systemMessage: `⚠️ 上下文即将压缩，建议先 /save-session 保存关键进展`
    }));

  } catch (err) {
    // 静默处理错误
  }

  process.exit(0);
}

main().catch(() => {
  process.exit(0);
});
