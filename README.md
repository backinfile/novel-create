# Novel Create Skill for Claude Code

系统化小说创作流程 —— 基于布兰登·桑德森写作方法论，从点子到成品的 7 步闭环创作系统。

---

## 安装

### 前提条件

- 已安装 [Claude Code](https://claude.ai/code)

### 安装步骤

**方式一：直接克隆（推荐）**

```bash
# 进入你的项目目录
cd your-project

# 创建 skills 目录并克隆
git clone https://github.com/yourusername/novel-create.git .claude/skills/novel-create
```

**方式二：手动复制**

1. 下载本仓库代码
2. 复制到你的项目目录：

```bash
mkdir -p .claude/skills/
cp -r novel-create .claude/skills/
```

### 验证安装

在 Claude Code 中输入以下任一命令，如果 skill 正确加载，会显示创作流程说明：

```
/novel-create
```

或中文触发词：

```
写小说
```

---

## 项目结构

```
novel-create/
├── SKILL.md                    # Skill 主入口（Claude Code 加载时读取）
├── README.md                   # 本文件
├── steps/                      # 7步创作流程详解
│   ├── step-01-core.md         # 第1步：提取核心
│   ├── step-02-expand.md       # 第2步：扩展探索
│   ├── step-03-compress.md     # 第3步：压缩聚焦
│   ├── step-04-outline.md      # 第4步：大纲设计
│   ├── step-05-refine.md       # 第5步：大纲细化
│   ├── step-06-chapters.md     # 第6步：章节大纲
│   └── step-07-write.md        # 第7步：生成正文
├── guides/                     # 专项指南
│   └── character-feelings.md   # 人物感受设计指南
├── principles/                 # 核心原则
│   └── questioning.md          # 渐进式提问原则
├── checklists/                 # 检查清单
│   └── quality.md              # 质量检查清单
├── state/                      # 状态管理系统
│   ├── README.md               # 状态管理说明
│   ├── state-template.json     # 状态模板
│   ├── state-manager.js        # 状态管理工具
│   ├── recovery-flow.md        # 恢复流程文档
│   └── quick-reference.md      # 快速参考
└── references/                 # 参考资料（布兰登·桑德森写作课）
    ├── brandon_sanderson_writing_course.md
    ├── brandon_sanderson_plot.md
    ├── brandon_sanderson_characters.md
    ├── brandon_sanderson_worldbuilding.md
    └── brandon_sanderson_magic.md
```

---

## 使用方法

### 启动命令

| 命令 | 说明 |
|------|------|
| `/novel-create` | 开始创作（自动检测并恢复进行中的项目） |
| `/novel-create new` | 强制开始新项目，忽略已有状态 |
| `/novel-create step [数字]` | 跳转到指定步骤（1-7） |
| `/novel-create status` | 查看当前项目状态 |

### 中文触发词

以下任意短语都可以触发 skill：

- `写小说`
- `创建小说`
- `开始写小说`
- `小说创作`
- `novel create`
- `从点子到小说`

### 交互控制

创作过程中，你可以随时输入：

- `保存状态` —— 创建手动检查点
- `查看状态` —— 显示当前进度
- `回退到步骤 X` —— 返回到之前的任意步骤

---

## 7步创作流程

| 步骤 | 名称 | 目标 | 产出文件 |
|------|------|------|----------|
| 1 | **提取核心** | 通过深度追问，找到故事最核心的点 | `core.md` |
| 2 | **扩展** | 向各个方向探索可能性，产生大量素材 | `expansions/*.md` |
| 3 | **压缩** | 从扩展素材中提取子核心，建立层次结构 | 更新 `core.md` |
| 4 | **大纲** | 基于核心和子核心，设计完整大纲 | `outline.md` |
| 5 | **大纲细化** | 优化大纲结构，埋设伏笔 | `outline-v2.md` |
| 6 | **章节大纲** | 按章节安排叙事，明确每章任务 | `chapters.md` |
| 7 | **生成正文** | 根据章节大纲写出小说 | `manuscript/*.md` |

---

## 状态管理

本 skill 内置自动状态管理系统，无需手动管理文件。

### 自动保存

每个关键节点会自动保存进度到 `.novel-state/state.json`：

```
.novel-state/
├── state.json              # 当前状态（步骤、已完成内容、文件路径）
├── checkpoints/            # 阶段快照备份
│   ├── step-01-20240403-143022.json
│   ├── step-03-20240404-091512.json
│   └── ...
└── README.md
```

### 自动恢复

启动 skill 时，会自动检测是否有进行中的项目：

```
用户: /novel-create

Claude: 检测到进行中的项目《星辰之海》（创建于 2024-04-01）
        当前进度：第3步 - 压缩（已完成第1、2步）
        最后更新：2天前

        请选择：
        1. 恢复项目，继续第3步
        2. 查看项目详情
        3. 开始新项目
```

---

## 核心特色

### 1. 系统化流程

7步渐进式创作，从点子到成品：

```
点子 → 核心 → 扩展 → 压缩 → 大纲 → 细化 → 章节 → 正文
```

### 2. 人物感受优先

人物设计以「感受四维度」为核心：

- **作者的感受** → 你写这个角色时怀着什么情感？
- **角色对自身的感受** → 他如何看待自己？
- **角色对他人的感受** → 他对周围人持什么态度？
- **角色对世界的感受** → 他如何看待这个世界？

感受决定角色的行为逻辑、言语方式和内在矛盾，是人物有血有肉的关键。

### 3. 可回退迭代

任何步骤都可以回到之前重新调整，支持创作中的反复打磨。

### 4. 多 Agent 协作

第2步（扩展）和第4步（大纲）支持并行探索不同方向，然后汇总比较选择最佳方案。

### 5. 桑德森方法论

全程参考布兰登·桑德森的写作理论：

- **Promise/Progress/Payoff** —— 承诺、进展、兑现
- **基调承诺** —— 开头给读者的情感预期
- **Big P Plot / Little p Plot** —— 大情节与小情节

---

## 工作流示例

```
用户: 我想写一本关于时间旅行的小说

Claude: [第1步] 让我们先找到核心...
   ↓
创建 core.md 记录核心概念
   ↓
用户确认后进入下一步
   ↓
Claude: [第2步] 现在我们来扩展可能性...
   ↓
启用多个 agent 探索不同方向
   ↓
用户选择有价值的方向
   ↓
...继续后续步骤
```

---

## 参考资源

本 skill 包含以下布兰登·桑德森写作课参考资料：

| 文件 | 内容 | 适用步骤 |
|------|------|----------|
| `brandon_sanderson_writing_course.md` | 写作课程总览 | 全部 |
| `brandon_sanderson_plot.md` | 剧情设计 | 第1、4、5步 |
| `brandon_sanderson_characters.md` | 人物设计 | 第2、4步 |
| `brandon_sanderson_worldbuilding.md` | 世界观设计 | 第2、4步 |
| `brandon_sanderson_magic.md` | 魔法系统设计 | 第2、4步（如涉及） |

---

## 故障排查

### Skill 未加载

如果输入 `/novel-create` 提示命令不存在：

1. 确认 `.claude/skills/novel-create/` 目录存在
2. 确认 `SKILL.md` 文件存在于该目录
3. 重启 Claude Code

### 状态丢失

如果项目状态异常：

1. 检查 `.novel-state/state.json` 是否存在
2. 查看 `checkpoints/` 目录是否有备份
3. 使用 `/novel-create step [数字]` 手动跳转到指定步骤

---

## 许可证

MIT License

---

## 致谢

本 skill 的写作方法论基于 **Brandon Sanderson**（布兰登·桑德森）的免费写作课程。

Brandon Sanderson 是《迷雾之子》《风暴光典》等畅销系列的作者，他在 YouTube 上分享了系统的写作教学内容。本 skill 中的参考资料是对其教学内容的整理和提炼，用于 AI 辅助小说创作场景。
