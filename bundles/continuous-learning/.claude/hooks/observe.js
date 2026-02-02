#!/usr/bin/env node
/**
 * Continuous Learning v2 - Observation Hook
 * 
 * 触发时机：PreToolUse / PostToolUse
 * 功能：捕获工具使用事件，用于 pattern 分析
 * 
 * 为什么使用 hooks 而非 skills 进行观察:
 * - Skills 是概率性的（~50-80% 触发率）
 * - Hooks 是确定性的（100% 触发）
 * - 这确保了不会遗漏任何 patterns
 * 
 * Hook 配置 (在 settings.json 中):
 * {
 *   "hooks": {
 *     "PreToolUse": [{
 *       "matcher": "*",
 *       "hooks": [{ "type": "command", "command": "node .claude/hooks/observe.js pre" }]
 *     }],
 *     "PostToolUse": [{
 *       "matcher": "*",
 *       "hooks": [{ "type": "command", "command": "node .claude/hooks/observe.js post" }]
 *     }]
 *   }
 * }
 */

const path = require('path');

// 使用本地 lib
const libPath = path.join(__dirname, '..', 'lib');
const { debug, truncate } = require(path.join(libPath, 'utils'));
const {
  DEFAULT_CONFIG,
  recordObservation,
  ensureLearningDirs
} = require(path.join(libPath, 'learning'));

// 获取 hook 类型参数
const hookType = process.argv[2] || 'unknown';

async function main() {
  try {
    // 确保目录存在
    ensureLearningDirs();
    
    // 读取 stdin (Claude Code 通过 stdin 传递 hook 数据)
    let inputData = '';
    
    // 设置超时，避免无限等待
    const timeout = setTimeout(() => {
      process.exit(0);
    }, 1000);
    
    process.stdin.setEncoding('utf8');
    
    for await (const chunk of process.stdin) {
      inputData += chunk;
    }
    
    clearTimeout(timeout);
    
    if (!inputData.trim()) {
      process.exit(0);
    }
    
    // 解析输入
    let hookData;
    try {
      hookData = JSON.parse(inputData);
    } catch {
      debug('[ContinuousLearning] 无法解析 hook 数据');
      process.exit(0);
    }
    
    // 提取相关字段
    const toolName = hookData.tool_name || hookData.tool || 'unknown';
    const toolInput = hookData.tool_input || hookData.input || {};
    const toolOutput = hookData.tool_output || hookData.output || '';
    const sessionId = hookData.session_id || process.env.CLAUDE_SESSION_ID || 'unknown';
    
    // 检查是否应该忽略此工具
    const config = DEFAULT_CONFIG.v2;
    if (config.observation.ignore_tools.includes(toolName)) {
      // 透传原始数据
      console.log(inputData);
      process.exit(0);
    }
    
    // 构建观察记录
    const eventType = hookType === 'pre' ? 'tool_start' : 'tool_complete';
    
    const observation = {
      event: eventType,
      tool: toolName,
      session: sessionId
    };
    
    // 添加输入/输出（截断过长内容）
    if (eventType === 'tool_start' && toolInput) {
      observation.input = truncate(
        typeof toolInput === 'string' ? toolInput : JSON.stringify(toolInput),
        5000
      );
    }
    
    if (eventType === 'tool_complete' && toolOutput) {
      observation.output = truncate(
        typeof toolOutput === 'string' ? toolOutput : JSON.stringify(toolOutput),
        5000
      );
    }
    
    // 记录观察
    recordObservation(observation);
    
    // 透传原始数据（不阻塞 hook 链）
    console.log(inputData);
    
  } catch (err) {
    debug(`[ContinuousLearning] Observe error: ${err.message}`);
    // 确保在错误时也透传数据
    process.stdout.write(process.stdin.read() || '');
  }
  
  process.exit(0);
}

main().catch(() => {
  process.exit(0);
});
