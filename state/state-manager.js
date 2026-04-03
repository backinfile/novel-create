/**
 * Novel Create 状态管理器
 *
 * 提供状态保存、恢复、检查点管理等功能
 */

const fs = require('fs');
const path = require('path');

const STATE_DIR = '.novel-state';
const STATE_FILE = 'state.json';
const CHECKPOINTS_DIR = 'checkpoints';
const ARCHIVES_DIR = 'archives';

class StateManager {
  constructor(projectRoot = '.') {
    this.root = projectRoot;
    this.statePath = path.join(this.root, STATE_DIR, STATE_FILE);
    this.checkpointsPath = path.join(this.root, STATE_DIR, CHECKPOINTS_DIR);
    this.archivesPath = path.join(this.root, STATE_DIR, ARCHIVES_DIR);
  }

  /**
   * 初始化状态目录结构
   */
  init() {
    [STATE_DIR, path.join(STATE_DIR, CHECKPOINTS_DIR), path.join(STATE_DIR, ARCHIVES_DIR)].forEach(dir => {
      const fullPath = path.join(this.root, dir);
      if (!fs.existsSync(fullPath)) {
        fs.mkdirSync(fullPath, { recursive: true });
      }
    });
  }

  /**
   * 检查是否存在进行中的项目
   */
  hasActiveProject() {
    if (!fs.existsSync(this.statePath)) {
      return false;
    }
    try {
      const state = this.loadState();
      return state.progress?.status === 'in_progress';
    } catch {
      return false;
    }
  }

  /**
   * 加载当前状态
   */
  loadState() {
    if (!fs.existsSync(this.statePath)) {
      return this.getDefaultState();
    }
    const content = fs.readFileSync(this.statePath, 'utf-8');
    return JSON.parse(content);
  }

  /**
   * 保存状态
   */
  saveState(state) {
    this.init();
    state.project.updated_at = new Date().toISOString();
    fs.writeFileSync(this.statePath, JSON.stringify(state, null, 2), 'utf-8');
  }

  /**
   * 获取默认状态模板
   */
  getDefaultState() {
    return {
      version: '1.0',
      project: {
        name: '',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      progress: {
        current_step: 1,
        current_step_name: '提取核心',
        completed_steps: [],
        status: 'in_progress'
      },
      files: {
        core: '',
        expansions: [],
        outline: '',
        outline_v2: '',
        chapters: '',
        manuscript: []
      },
      checkpoints: [],
      notes: {
        user_preferences: {},
        key_decisions: [],
        open_questions: []
      }
    };
  }

  /**
   * 创建新状态
   */
  createNewState(projectName = '') {
    const state = this.getDefaultState();
    if (projectName) {
      state.project.name = projectName;
    }
    this.saveState(state);
    return state;
  }

  /**
   * 更新进度
   */
  updateProgress(step, stepName, status = 'in_progress') {
    const state = this.loadState();

    if (step > 1 && !state.progress.completed_steps.includes(`step-${(step - 1).toString().padStart(2, '0')}`)) {
      state.progress.completed_steps.push(`step-${(step - 1).toString().padStart(2, '0')}`);
    }

    state.progress.current_step = step;
    state.progress.current_step_name = stepName;
    state.progress.status = status;

    this.saveState(state);
    return state;
  }

  /**
   * 记录文件路径
   */
  recordFile(fileType, filePath) {
    const state = this.loadState();

    if (fileType === 'manuscript') {
      if (!state.files.manuscript.includes(filePath)) {
        state.files.manuscript.push(filePath);
      }
    } else if (fileType === 'expansions') {
      if (!state.files.expansions.includes(filePath)) {
        state.files.expansions.push(filePath);
      }
    } else {
      state.files[fileType] = filePath;
    }

    this.saveState(state);
    return state;
  }

  /**
   * 记录关键决策
   */
  recordDecision(step, decision, content) {
    const state = this.loadState();
    state.notes.key_decisions.push({
      step,
      decision,
      content,
      timestamp: new Date().toISOString()
    });
    this.saveState(state);
    return state;
  }

  /**
   * 创建检查点
   */
  createCheckpoint(stepName, description = '') {
    this.init();

    const state = this.loadState();
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const checkpointFile = `checkpoint-${stepName}-${timestamp}.json`;
    const checkpointPath = path.join(this.checkpointsPath, checkpointFile);

    const checkpoint = {
      ...state,
      checkpoint: {
        name: stepName,
        description,
        created_at: new Date().toISOString()
      }
    };

    fs.writeFileSync(checkpointPath, JSON.stringify(checkpoint, null, 2), 'utf-8');

    state.checkpoints.push({
      file: checkpointFile,
      step: state.progress.current_step,
      step_name: stepName,
      created_at: new Date().toISOString()
    });

    this.saveState(state);
    return { checkpoint, checkpointPath };
  }

  /**
   * 恢复检查点
   */
  restoreCheckpoint(checkpointFile) {
    const checkpointPath = path.join(this.checkpointsPath, checkpointFile);
    if (!fs.existsSync(checkpointPath)) {
      throw new Error(`检查点不存在: ${checkpointFile}`);
    }

    const content = fs.readFileSync(checkpointPath, 'utf-8');
    const checkpoint = JSON.parse(content);

    // 恢复状态（移除 checkpoint 包装）
    const state = { ...checkpoint };
    delete state.checkpoint;

    this.saveState(state);
    return state;
  }

  /**
   * 归档当前项目
   */
  archiveCurrentProject() {
    if (!fs.existsSync(this.statePath)) {
      return null;
    }

    this.init();

    const state = this.loadState();
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const archiveName = `${state.project.name || 'untitled'}-${timestamp}`;
    const archivePath = path.join(this.archivesPath, `${archiveName}.json`);

    fs.copyFileSync(this.statePath, archivePath);

    // 清空当前状态
    fs.unlinkSync(this.statePath);

    return archivePath;
  }

  /**
   * 获取状态摘要
   */
  getStatusSummary() {
    const state = this.loadState();

    return {
      projectName: state.project.name || '未命名项目',
      createdAt: state.project.created_at,
      updatedAt: state.project.updated_at,
      currentStep: state.progress.current_step,
      currentStepName: state.progress.current_step_name,
      completedSteps: state.progress.completed_steps.length,
      totalSteps: 7,
      status: state.progress.status,
      files: {
        core: !!state.files.core,
        expansions: state.files.expansions.length,
        outline: !!state.files.outline,
        outlineV2: !!state.files.outline_v2,
        chapters: !!state.files.chapters,
        manuscript: state.files.manuscript.length
      }
    };
  }

  /**
   * 格式化状态显示
   */
  formatStatus() {
    const summary = this.getStatusSummary();

    return `
📚 项目：${summary.projectName}
📅 创建：${summary.createdAt}
🔄 更新：${summary.updatedAt}

📊 进度：${summary.completedSteps}/${summary.totalSteps} 步骤完成
🎯 当前：Step ${summary.currentStep} - ${summary.currentStepName}
📋 状态：${summary.status === 'in_progress' ? '进行中' : '已完成'}

📁 文件：
  ${summary.files.core ? '✅' : '⬜'} core.md (核心)
  ${summary.files.expansions > 0 ? '✅' : '⬜'} expansions/ (${summary.files.expansions} 个)
  ${summary.files.outline ? '✅' : '⬜'} outline.md (大纲)
  ${summary.files.outlineV2 ? '✅' : '⬜'} outline-v2.md (细化大纲)
  ${summary.files.chapters ? '✅' : '⬜'} chapters.md (章节大纲)
  ${summary.files.manuscript > 0 ? '✅' : '⬜'} manuscript/ (${summary.files.manuscript} 章)
`;
  }
}

module.exports = StateManager;

// CLI 用法
if (require.main === module) {
  const manager = new StateManager();
  const command = process.argv[2];

  switch (command) {
    case 'status':
      console.log(manager.formatStatus());
      break;
    case 'init':
      manager.init();
      console.log('状态目录已初始化');
      break;
    case 'checkpoint':
      const step = process.argv[3] || 'manual';
      const desc = process.argv[4] || '';
      const result = manager.createCheckpoint(step, desc);
      console.log(`检查点已创建: ${result.checkpointPath}`);
      break;
    default:
      console.log(`
用法: node state-manager.js <命令>

命令:
  status      显示当前状态
  init        初始化状态目录
  checkpoint  创建检查点
      `);
  }
}
