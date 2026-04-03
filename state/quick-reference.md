# Novel Create 状态管理 - 快速参考

## 状态文件位置

```
项目根目录/
└── .novel-state/
    ├── state.json          # 当前状态（自动维护）
    ├── checkpoints/        # 阶段检查点备份
    │   ├── checkpoint-step-01-20240403-143022.json
    │   └── ...
    └── archives/           # 归档的历史项目
        └── 旧项目-20240401-091512.json
```

## 自动保存时机

| 时机 | 保存内容 |
|------|----------|
| 步骤完成时 | `current_step`, `completed_steps` |
| 文件创建/更新时 | 文件路径到 `files` |
| 关键决策时 | 决策记录到 `notes.key_decisions` |
| 用户要求时 | 完整检查点到 `checkpoints/` |

## 启动行为

```
/novel-create
  ↓
检测 .novel-state/state.json
  ↓
├─ 不存在 → 开始新项目
│
└─ 存在且进行中 → 显示恢复选项
    ├─ 1. 恢复项目
    ├─ 2. 查看详情
    ├─ 3. 回退步骤
    └─ 4. 开始新项目
```

## 状态字段说明

```json
{
  "project": {
    "name": "项目名称",
    "created_at": "创建时间",
    "updated_at": "最后更新时间"
  },
  "progress": {
    "current_step": 3,              // 当前步骤 1-7
    "current_step_name": "压缩",     // 当前步骤名称
    "completed_steps": ["step-01", "step-02"],  // 已完成步骤
    "status": "in_progress"         // in_progress / completed
  },
  "files": {
    "core": "./core.md",            // 核心文件路径
    "expansions": [...],            // 扩展文件列表
    "outline": "./outline.md",      // 大纲文件路径
    "outline_v2": "./outline-v2.md", // 细化大纲路径
    "chapters": "./chapters.md",    // 章节大纲路径
    "manuscript": [...]             // 章节文件列表
  },
  "notes": {
    "key_decisions": [...],         // 关键决策记录
    "open_questions": [...],        // 待解决问题
    "user_preferences": {}          // 用户偏好设置
  }
}
```

## 用户命令

| 命令 | 作用 |
|------|------|
| `/novel-create` | 智能启动（检测并恢复） |
| `/novel-create new` | 强制开始新项目 |
| `/novel-create step 4` | 直接跳转到步骤4 |
| `/novel-create status` | 查看当前状态 |
| `保存状态` | 创建手动检查点 |
| `查看状态` | 显示当前进度 |
| `回退到步骤 2` | 回退到指定步骤 |

## 恢复示例

### 场景1：正常恢复

```
用户: /novel-create
Claude: 检测到进行中的项目《星辰之海》
        当前：Step 3 - 压缩（已完成 Step 1, 2）
        最后更新：2天前

        1. 恢复项目  2. 查看详情  3. 回退  4. 新项目

用户: 1
Claude: [读取 core.md 和 expansions/]
        欢迎回到《星辰之海》！
        之前我们探索了人物方向和情节方向...
        现在开始 Step 3：压缩
```

### 场景2：回退步骤

```
用户: /novel-create
Claude: [显示状态]
用户: 3
Claude: 选择要回退到的步骤：
        1. Step 1 - 提取核心
        2. Step 2 - 扩展
        [当前在 Step 3]

用户: 2
Claude: 已回退到 Step 2
        当前文件将保留，您可以重新探索
```

### 场景3：写作中断恢复

```
用户: /novel-create
Claude: 检测到进行中的项目《星辰之海》
        当前：Step 7 - 按章节生成
        写作进度：第5章/共20章
        最后更新：3小时前

        1. 恢复项目  2. 查看详情  3. 回退  4. 新项目

用户: 1
Claude: 欢迎回来！正在写第6章《迷雾中的真相》
        本章任务：主角发现关键线索，气氛转向紧张
        准备好继续了吗？
```
