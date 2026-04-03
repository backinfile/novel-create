# 状态恢复流程

本文档描述 skill 启动时如何检测和恢复项目状态。

## 启动检测流程

```
用户输入: /novel-create

1. 检测 .novel-state/state.json 是否存在
   └── 否 → 询问用户项目名 → 创建新状态 → 进入 Step 1
   └── 是 → 读取状态文件

2. 检查 state.progress.status
   └── "completed" → 询问是否开始新项目还是查看已完成项目
   └── "in_progress" → 显示恢复提示

3. 显示项目摘要
   检测到进行中的项目：{project.name}
   当前进度：Step {current_step} - {current_step_name}
   已完成：{completed_steps.length}/7 步骤
   最后更新：{updated_at}

   请选择：
   1. 恢复项目，继续当前步骤
   2. 查看项目详情
   3. 回退到之前的步骤
   4. 开始新项目（备份当前）

4. 根据选择执行
   └── 选择 1 → 进入步骤恢复流程
   └── 选择 2 → 显示详细状态 → 返回步骤 3
   └── 选择 3 → 显示步骤列表 → 用户选择 → 回退
   └── 选择 4 → 备份当前状态 → 创建新状态 → 进入 Step 1
```

## 步骤恢复流程

### Step 1: 提取核心 [CORE]

```
读取 state.files.core
└── 不存在 → 全新开始 Step 1
└── 存在 → 读取 core.md

显示：
  "欢迎回到 {project.name}！"
  "之前我们确定了故事核心："
  "[显示 core.md 的一句话概括]"

询问：
  "需要调整核心内容吗？"
  └── 是 → 进入编辑模式 → 完成后更新文件和状态
  └── 否 → 询问 "进入 Step 2：扩展？"
```

### Step 2: 扩展 [EXPAND]

```
读取 state.files.core
读取 state.files.expansions

显示：
  "当前进度：Step 2 - 扩展"
  "已探索方向：{expansions.length} 个"
  "{列出已探索的方向文件}"

询问：
  "继续探索新方向，还是回顾已有方向？"
  └── 继续 → 询问 "从哪个方向开始？"
  └── 回顾 → 读取指定文件 → 询问是否修改
```

### Step 3: 压缩 [COMPRESS]

```
读取 state.files.expansions
读取 state.files.core

显示：
  "当前进度：Step 3 - 压缩"
  "我们需要从以下扩展内容中提取子核心："
  "{列出 expansions}"

如 core.md 已有子核心章节：
  "已有子核心：[显示内容]"
  "需要调整吗？"
```

### Step 4: 大纲 [OUTLINE]

```
读取 state.files.core
检查 state.files.outline

如 outline.md 不存在：
  "基于核心和子核心，开始设计大纲..."

如 outline.md 部分存在：
  "检测到已有大纲，完成度：{评估}"
  "从哪个模块继续？"
```

### Step 5: 大纲细化 [REFINE]

```
读取 state.files.outline 或 state.files.outline_v2

显示当前大纲状态
询问从哪个优化维度开始
```

### Step 6: 章节大纲 [CHAPTER OUTLINE]

```
读取 state.files.outline_v2 或 state.files.outline
检查 state.files.chapters

如 chapters.md 存在：
  "已有章节大纲，共 X 章"
  "从第几章开始继续？"
```

### Step 7: 按章节生成 [WRITE]

```
读取 state.files.chapters
读取 state.files.manuscript

计算已完成章节数
显示：
  "写作进度：{manuscript.length}/{总章数}"
  "已完成：{列出已完成章节}"
  "下一章：第 X 章 - {标题}"

询问：
  "从第 X 章继续？还是跳到其他章节？"
```

## 回退机制

```
用户选择回退到步骤 N

1. 从 state.checkpoints 查找步骤 N 的检查点
   └── 找到 → 恢复到该检查点
   └── 未找到 → 使用当前状态，修改 current_step

2. 显示：
   "已回退到 Step N"
   "此步骤之后的进度将重新进行"

3. 可选：询问是否保留后续步骤的文件
   └── 保留 → 仅修改状态，文件不动
   └── 删除 → 删除后续步骤产生的文件
```

## 手动控制命令

用户可以在任何时候输入：

- `保存状态` / `checkpoint` → 创建手动检查点
- `查看状态` / `status` → 显示当前进度
- `回退到步骤 X` / `backto X` → 回退到指定步骤
- `完成本章` / `done` → 当前步骤完成，进入下一步
