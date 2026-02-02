#!/usr/bin/env node
/**
 * Continuous Learning - Stop Hook
 * 
 * 触发时机：会话结束 (Stop hook)
 * 功能：评估会话是否包含值得提取的 patterns
 * 
 * 为什么使用 Stop hook 而非 UserPromptSubmit:
 * - Stop 只在会话结束时运行一次（轻量）
 * - UserPromptSubmit 在每条消息时运行（增加延迟）
 * - Stop 时有完整的会话上下文
 */

const path = require('path');

// 使用本地 lib
const libPath = path.join(__dirname, '..', 'lib');
const { log, debug, getDateString } = require(path.join(libPath, 'utils'));
const {
  DEFAULT_CONFIG,
  shouldEvaluateSession,
  getLearningStatus,
  ensureLearningDirs
} = require(path.join(libPath, 'learning'));

async function main() {
  try {
    // 确保目录存在
    ensureLearningDirs();
    
    // 获取会话信息
    const transcriptPath = process.env.CLAUDE_TRANSCRIPT_PATH || '';
    const sessionId = process.env.CLAUDE_SESSION_ID || '';
    
    if (!transcriptPath) {
      // 没有 transcript 信息，静默退出
      process.exit(0);
    }
    
    // 尝试读取 transcript 获取消息数
    let messageCount = 0;
    try {
      const fs = require('fs');
      if (fs.existsSync(transcriptPath)) {
        const content = fs.readFileSync(transcriptPath, 'utf8');
        // 简单计数 user 消息
        const userMessages = (content.match(/"type"\s*:\s*"user"/g) || []).length;
        messageCount = userMessages;
      }
    } catch {
      // 无法读取 transcript
    }
    
    // 检查是否应该评估
    if (!shouldEvaluateSession(messageCount)) {
      debug(`[ContinuousLearning] 会话较短 (${messageCount} 条消息)，跳过评估`);
      process.exit(0);
    }
    
    // 获取当前学习状态
    const status = getLearningStatus();
    
    // 输出提示信息
    log(`[ContinuousLearning] 会话包含 ${messageCount} 条消息`);
    log(`[ContinuousLearning] 当前已学习: ${status.v1.learnedSkillsCount} 个 skills, ${status.v2.instinctsCount} 个 instincts`);
    
    // 如果有可进化的集群，提示用户
    if (status.v2.evolvableClusters.length > 0) {
      log(`[ContinuousLearning] 发现 ${status.v2.evolvableClusters.length} 个可进化的 instinct 集群`);
      log(`[ContinuousLearning] 使用 /evolve 查看详情`);
    }
    
    // 提示用户可以使用 /learn 提取 patterns
    log(`[ContinuousLearning] 如果本次会话有值得保存的 patterns，可以运行 /learn`);
    
  } catch (err) {
    debug(`[ContinuousLearning] Error: ${err.message}`);
  }
  
  process.exit(0);
}

main().catch(() => {
  process.exit(0);
});
