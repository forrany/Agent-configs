#!/usr/bin/env node
/**
 * Memory SessionStart Hook - 检查可用的会话记忆
 * 
 * 触发时机：新会话开始
 * 功能：检测并提示用户有可用的历史记忆
 */

const path = require('path');

// 使用本地 lib（相对于 .claude 目录）
const libPath = path.join(__dirname, '..', 'lib');
const { checkMemoryStatus } = require(path.join(libPath, 'memory'));
const { log, getWorkspaceRoot } = require(path.join(libPath, 'utils'));

async function main() {
  try {
    const workspace = getWorkspaceRoot();
    const status = checkMemoryStatus(workspace);

    if (!status.exists) {
      // 没有记忆目录 - 新项目正常情况
      process.exit(0);
    }

    if (status.count === 0) {
      // 有目录但没有最近的记忆
      process.exit(0);
    }

    // 发现最近的记忆 - 通过 JSON 格式注入系统提示
    let message = `📝 检测到 ${status.count} 个最近的会话记忆`;

    if (status.latest) {
      message += `\n   最近: ${status.latest.relativePath}`;
    }

    if (status.count === 1) {
      message += `\n   💡 使用 /load-session 加载，或直接 @ 引用`;
    } else {
      message += `\n   💡 使用 /list-sessions 查看，/load-session 加载`;
    }

    // 输出 JSON 格式
    // SessionStart 只支持 systemMessage 字段显示给用户
    console.log(JSON.stringify({
      systemMessage: message
    }))

  } catch (err) {
    // 静默处理错误 - 记忆功能是可选的
  }

  process.exit(0);
}

main().catch(() => {
  process.exit(0);
});
