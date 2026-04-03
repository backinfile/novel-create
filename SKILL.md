# novel-create

系统化小说创作流程 - 基于布兰登·桑德森写作方法论，从点子到成品的7步闭环创作系统。

## Usage

- `/novel-create` - 开始新小说创作流程（自动检测并恢复进行中的项目）
- `/novel-create new` - 强制开始新项目，忽略已有状态
- `/novel-create step [数字]` - 从指定步骤开始
- `/novel-create status` - 查看当前项目状态

## Triggers

- /novel-create
- 写小说
- 创建小说
- 开始写小说
- 小说创作
- novel create
- 从点子到小说

---

## 状态管理

本 skill 内置状态管理系统，自动记录每个阶段的进度。

### 自动恢复机制

启动时，skill 会自动检测 `.novel-state/state.json`：
- 如有进行中的项目 → 询问是否恢复
- 如用户选择恢复 → 读取状态，回到上次离开的位置
- 如选择新项目 → 备份旧状态，重新开始

### 状态文件结构

```
.novel-state/
├── state.json          # 当前状态（当前步骤、已完成步骤、文件路径）
├── checkpoints/        # 阶段快照备份
│   ├── step-01-20240403-143022.json
│   ├── step-03-20240404-091512.json
│   └── ...
└── README.md
```

### 手动控制

- 随时输入 `保存状态` 创建手动检查点
- 输入 `查看状态` 显示当前进度
- 输入 `回退到步骤 X` 恢复到指定步骤

---

---

## Bundled Resources

本 skill 包含以下资源文件：

```
novel-create/
├── SKILL.md                # 本文件：主入口
├── README.md               # 使用说明
├── steps/                  # 7步流程详解
│   ├── step-01-core.md     # 提取核心
│   ├── step-02-expand.md   # 扩展
│   ├── step-03-compress.md # 压缩
│   ├── step-04-outline.md  # 大纲
│   ├── step-05-refine.md   # 大纲细化
│   ├── step-06-chapters.md # 章节大纲
│   └── step-07-write.md    # 按章节生成
├── guides/                 # 专项指南
│   └── character-feelings.md  # 人物感受设计
├── principles/             # 核心原则
│   └── questioning.md      # 渐进式提问原则
├── checklists/             # 检查清单
│   └── quality.md          # 质量检查清单
├── state/                  # 状态管理
│   ├── README.md           # 状态管理说明
│   ├── state-template.json # 状态模板
│   ├── state-manager.js    # 状态管理工具
│   └── recovery-flow.md    # 恢复流程文档
└── references/             # 参考资料
    ├── brandon_sanderson_writing_course.md
    ├── brandon_sanderson_plot.md
    ├── brandon_sanderson_characters.md
    ├── brandon_sanderson_worldbuilding.md
    └── brandon_sanderson_magic.md
```

---

# 小说创作流程 Skill

## 概述

本 skill 实现一个7步小说创作流程，参考布兰登·桑德森的写作教程，帮助用户从最初的想法系统地发展到完整的小说。

## 核心资料引用

创作过程中需重点参考以下资料（位于 `references/` 目录）：

| 文件 | 内容 | 何时读取 |
|------|------|----------|
| `references/brandon_sanderson_writing_course.md` | 桑德森写作课程总览 | 任何步骤开始前，了解整体方法论 |
| `references/brandon_sanderson_plot.md` | 剧情设计篇 | Step 1, 4, 5 - 涉及 Promise/Progress/Payoff 结构 |
| `references/brandon_sanderson_characters.md` | 人物设计篇 | Step 2, 4 - 涉及人物设计 |
| `references/brandon_sanderson_worldbuilding.md` | 世界观设计篇 | Step 2, 4 - 涉及世界观构建 |
| `references/brandon_sanderson_magic.md` | 魔法系统设计篇 | Step 2, 4 - 如故事涉及魔法/规则系统 |

**重要**: 在执行各步骤前，先读取相关的参考文档，确保创作符合桑德森的方法论。

---

## 7步创作流程概览

| 步骤 | 名称 | 目标 | 详细文档 | 状态保存点 |
|------|------|------|----------|------------|
| Step 1 | 提取核心 [CORE] | 通过深度追问，找到用户真正想写的那个故事 | [steps/step-01-core.md](steps/step-01-core.md) | `core.md` 创建后 |
| Step 2 | 扩展 [EXPAND] | 向各个方向探索可能性，产生大量素材 | [steps/step-02-expand.md](steps/step-02-expand.md) | 每个方向探索后 |
| Step 3 | 压缩 [COMPRESS] | 从扩展素材中提取【子核心】，建立层次结构 | [steps/step-03-compress.md](steps/step-03-compress.md) | `core.md` 更新后 |
| Step 4 | 大纲 [OUTLINE] | 基于核心和子核心，设计完整大纲 | [steps/step-04-outline.md](steps/step-04-outline.md) | `outline.md` 创建后 |
| Step 5 | 大纲细化 [REFINE] | 优化大纲，让故事更紧凑有力 | [steps/step-05-refine.md](steps/step-05-refine.md) | `outline-v2.md` 创建后 |
| Step 6 | 章节大纲 [CHAPTER OUTLINE] | 从章节角度安排叙事，明确每章任务 | [steps/step-06-chapters.md](steps/step-06-chapters.md) | `chapters.md` 创建后 |
| Step 7 | 按章节生成 [WRITE] | 根据章节大纲生成小说正文 | [steps/step-07-write.md](steps/step-07-write.md) | 每章完成后 |

### 阶段保存要求

每个步骤完成后，**必须**：
1. 更新 `state.json` 的当前步骤和已完成步骤列表
2. 记录该步骤产生的文件路径
3. 创建阶段检查点（checkpoint）
4. 向用户显示当前进度

---

## 专项指南

- [人物感受设计详细指南](guides/character-feelings.md) - 人物创作的核心理念

## 核心原则

- [渐进式提问原则](principles/questioning.md) - 与用户协作的基本方法

## 检查清单

- [质量检查清单](checklists/quality.md) - 每个步骤完成前的确认项

---

## 使用方式

### 启动命令
- `/novel-create` - 开始新小说创作流程（自动检测并恢复进行中的项目）
- `/novel-create new` - 强制开始新项目，忽略已有状态
- `/novel-create step [数字]` - 从指定步骤开始
- `/novel-create status` - 查看当前项目状态

### 启动流程

1. **检测状态**
   - 检查 `.novel-state/state.json` 是否存在
   - 如存在且状态为 `in_progress` → 询问用户是否恢复
   - 如不存在或用户选择新项目 → 创建新状态文件

2. **恢复流程**（如选择恢复）
   - 读取 `state.json` 获取当前步骤
   - 读取相关文件恢复上下文
   - 向用户显示上次进度摘要
   - 询问从当前步骤继续还是跳转到其他步骤

3. **新流程**（如选择新项目）
   - 备份旧状态到 `.novel-state/archives/`
   - 创建新的 `state.json`
   - 从 Step 1 开始

### 流程控制
- 每个步骤完成后，明确询问用户是否进入下一步
- 允许用户随时回退到之前的步骤
- 所有文档都保存在项目目录中
- **自动保存**：每个关键节点自动更新状态文件

### 状态保存时机

| 时机 | 保存内容 |
|------|----------|
| 步骤完成时 | 更新 `current_step`, `completed_steps` |
| 文件创建/更新时 | 记录文件路径到 `files` |
| 用户要求时 | 创建完整检查点到 `checkpoints/` |
| 关键决策时 | 记录决策到 `notes.key_decisions` |

### 多 Agent 协作
在 Step 2 和 Step 4 中，可使用多 Agent 并行探索：
```
Agent A: 探索人物方向
Agent B: 探索情节方向
Agent C: 探索设定方向
```
然后汇总比较，选择最佳方向。

### 恢复示例对话

```
用户: /novel-create

Claude: 检测到进行中的项目《星辰之海》（创建于 2024-04-01）
        当前进度：Step 3 - 压缩（已完成 Step 1, 2）
        最后更新：2天前

        请选择：
        1. 恢复项目，继续 Step 3
        2. 查看项目详情
        3. 开始新项目

用户: 1

Claude: [读取 core.md 和 expansions/ 目录恢复上下文]
        欢迎回到《星辰之海》！
        我们已完成了核心提取和扩展探索...
        现在开始 Step 3：压缩...
```
