# Step 5: 大纲细化 [REFINE]

**目标**: 优化大纲，让故事更紧凑有力

**状态保存点**: 优化完成后创建 `outline-v2.md` 并更新状态

---

## 步骤开始时的恢复流程

如从状态恢复进入本步骤：
1. 读取 `state.json` 的 `files.outline`
2. 读取 `outline.md` 恢复大纲内容
3. 询问用户："我们从哪个维度开始优化？（节奏/角色/情节/伏笔）"

## 流程

1. 先说明："现在我们来优化大纲，让它更紧凑有力。我会逐一检查几个关键维度。"

2. **逐步优化**（每次聚焦一个维度）：

   **节奏检查**：
   - 问："你觉得目前的情节节奏如何？有没有哪里觉得拖沓？"
   - 再问："有没有哪个场景你觉得可有可无？"

   **角色精简**（如有需要）：
   - 问："目前的角色数量你觉得合适吗？有没有可以合并或删除的配角？"
   - 再问："每个主要角色是否都承担了足够的叙事功能？"

   **情节压缩**：
   - 问："有没有相似的场景可以合并？"
   - 再问："有没有支线情节会分散主线注意力？"

   **伏笔规划**：
   - 问："结局需要哪些伏笔在前面埋下？"
   - 再问："悬念的设置和释放时机，你觉得在哪里最合适？"

3. 每完成一个维度的检查，与用户确认调整方案

## 输出

### 创建文件
更新 `outline.md`，标记 `v2-细化版`（或创建 `outline-v2.md`）

### 保存状态

**本步骤完成后**：
1. 更新 `state.json`：
   ```json
   {
     "progress": {
       "current_step": 6,
       "current_step_name": "章节大纲",
       "completed_steps": ["step-01", "step-02", "step-03", "step-04", "step-05"],
       "status": "in_progress"
     },
     "files": {
       "core": "./core.md",
       "expansions": [...],
       "outline": "./outline.md",
       "outline_v2": "./outline-v2.md"
     },
     "notes": {
       "key_decisions": [
         {
           "step": "step-05",
           "decision": "优化节奏",
           "content": "合并场景A和B，删除支线C..."
         }
       ]
     }
   }
   ```

2. 创建检查点 `.novel-state/checkpoints/step-05-{timestamp}.json`

3. 向用户显示进度：
   ```
   ✅ Step 5 完成！大纲已优化。

   📊 当前进度：5/7 步骤完成
   📁 已更新：outline.md → outline-v2.md
   🔄 状态已保存

   准备好进入 Step 6：章节大纲 吗？
   ```

## 桑德森参考

运用 "Big P Plot / Little p Plot" 理论审视结构
