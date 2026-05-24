# 视觉重设计计划：让家长一眼就想咨询

<!-- /autoplan restore point: /c/Users/wanddy/.gstack/projects/www.xhrjy.cn/HEAD-autoplan-restore-20260524.md -->

## 目标

让网站从"功能性的文字页面"变成"让家长信任并想立即咨询的专业教育机构网站"。不增加新页面或新内容，只通过视觉设计优化提升转化感。

## 核心问题诊断

1. **看起来像模板，不像机构** — 卡片网格 + 系统字体 + 无图片 = AI 生成感
2. **信任信号全部靠文字** — "硕博士专家团队"、"2012年成立"、"国家版权"这些信任点没有视觉强化
3. **视觉层次扁平** — 所有区块看起来权重一样，用户不知道先看哪里
4. **CTA 不够吸引人** — 两个圆角按钮淹没在页面中
5. **缺少情感连接** — 教育咨询是高信任决策，当前页面零情感温度

## 设计方向

**定位：** 专业但不冰冷，温暖但不随意，有学术气质但不枯燥。
**参考气质：** 好大学招生网站 + 高端教育咨询 + 中国家长信任感

## 实施步骤

### Step 1：字体升级 — 建立品牌感

当前用系统字体（-apple-system, PingFang SC），这是 AI slop 第一信号。

- 引入 Google Fonts: `Noto Serif SC`（标题用衬线体，传递学术/专业感）+ `Noto Sans SC`（正文）
- 或者用系统内置的楷体/宋体做标题，零网络请求
- 标题字号加大，字重拉开（h1: 900, h2: 700, body: 400）
- 调整 `letter-spacing`，中文标题稍微收紧

修改文件：`app/globals.css`（font-family, h1-h3 样式）

### Step 2：Hero 区域重设计 — 第一屏定生死

当前 Hero 是纯文字 + 渐变背景，缺乏记忆点。

- Hero 背景加入抽象装饰元素（CSS 实现的几何图形/渐变光斑，不需要图片）
- 在 Hero 右侧或下方加入"数据亮点"横条：**12年经验 | 985/211硕博士团队 | 5城校区 | 一对一服务**
- 主 CTA 按钮加大、加金色描边或脉冲动画，让"预约咨询"成为页面上最显眼的元素
- eyebrow 文字换成 badge 样式（圆角标签，品牌色底）

修改文件：`app/components/Hero.tsx`（增加 stats 横条）, `app/globals.css`（Hero 样式）

### Step 3：信任信号视觉强化

当前"中心优势"四张卡片看起来和其他卡片一样，没有特殊感。

- 优势卡片顶部加入图标（用 CSS/SVG 内联图标，不依赖图标库）：
  - 硕博士团队 → 学位帽图标
  - 自研系统 → 软件著作权图标
  - 一对一服务 → 握手/人物图标
  - 覆盖三阶段 → 时间轴图标
- 卡片加入左侧品牌色竖条（不是 AI slop 的 border-left，是更粗的、有圆角的装饰条）
- "服务目标"高亮卡片（红色背景）改为更有设计感的样式：大字号 + 数字标记

修改文件：`app/components/Card.tsx`（支持 icon prop）, `app/globals.css`（卡片样式）

### Step 4：页面节奏与层次优化

当前页面所有 section 间距和样式太均匀。

- Hero → 优势：紧密衔接，不加额外间距
- 优势 → 服务：用分割线或小装饰元素过渡
- 服务 section：卡片加入悬停效果（微上移 + 阴影增强）
- 专家 section：每个专家卡片加品牌色头像占位符（圆形，首字母）
- 媒体报道 section：改为时间线或徽章样式（不在 list 里堆文字）
- CTA Banner：降低视觉权重（当前红色大块太强势，抢了 Hero 的风头），改为更优雅的设计

修改文件：`app/page.tsx`（section 间距）, `app/globals.css`（间距、动画）

### Step 5：色彩层次细化

当前颜色体系是对的（红 + 金 + 暖白），但缺少层次感。

- 增加两个过渡色：`--brand-light: #f5e6e5`（浅红，用于 hover 背景）、`--gold-light: #faf3e3`（浅金，用于 badge 背景）
- 按钮 hover 加入微妙的亮度变化和过渡动画（`transition: all 0.2s ease`）
- 卡片 border 从 `--line` 改为更细腻的阴影，去掉粗边框
- 链接 hover 加下划线动画

修改文件：`app/globals.css`

### Step 6：微交互与动画

当前页面零动画，感觉静态。

- Hero 区域：标题淡入 + 微上移（CSS animation，`@keyframes fadeUp`）
- 卡片：hover 上移 4px + 阴影增强
- 按钮：hover 时微缩放（`transform: scale(1.02)`）
- section 进入视口时淡入（用 CSS `animation` + `IntersectionObserver` 或纯 CSS `@keyframes`）
- 所有过渡 `transition: all 0.2s ease`，不超过 0.3s

修改文件：`app/globals.css`（动画）, `app/components/Hero.tsx`（动画类名）

### Step 7：内页统一升级

所有内页（about, services, experts, cases, contact）同步升级：

- 页面顶部加面包屑或"返回首页"链接
- ContactCard：城市名加大加粗，电话号码做成可点击链接（`tel:` 协议）
- 专家卡片：加首字母头像占位符
- 内容区域间距统一

修改文件：各 `app/*/page.tsx`, `app/components/ContactCard.tsx`

## 不在范围内

- 新增页面或新内容
- 添加真实图片/照片（需要客户提供）
- 引入 UI 框架（Tailwind、Ant Design 等）
- 后端功能
- SEO/结构化数据修改
- 新增 JavaScript 库或 npm 依赖

## 文件影响范围

| 文件 | 改动类型 |
|------|----------|
| `app/globals.css` | 大幅重写（字体、颜色、动画、布局） |
| `app/components/Hero.tsx` | 增加 stats 横条、动画类名 |
| `app/components/Card.tsx` | 增加 icon 支持 |
| `app/components/CardGrid.tsx` | 可能微调 |
| `app/components/CTABanner.tsx` | 降低视觉权重 |
| `app/components/ContactCard.tsx` | 电话可点击、样式优化 |
| `app/page.tsx` | section 间距调整 |
| `app/about/page.tsx` | 同步样式 |
| `app/services/page.tsx` | 同步样式 |
| `app/experts/page.tsx` | 同步样式、头像占位 |
| `app/cases/page.tsx` | 同步样式 |
| `app/contact/page.tsx` | 同步样式 |

## 决策审计线索

| # | 阶段 | 决策 | 分类 | 原则 | 理由 | 放弃的方案 |
|---|------|------|------|------|------|-------------|
| 1 | CEO | 纯 CSS 重设计，不引入 UI 框架 | Mechanistic | P1 | 保持零依赖的简单性 | Tailwind/组件库 |
| 2 | CEO | 不添加真实照片 | User Constraint | P6 | 需要客户提供素材 | 使用占位图 |
| 3 | Design | 用 CSS 装饰元素替代图片 | Mechanistic | P1 | 无需图片资源即可提升视觉 | 购买 stock photos |
| 4 | Design | 标题用衬线字体传递学术感 | Taste | P1 | 教育机构需要传递专业/学术气质 | 保持系统字体 |
| 5 | Design | Hero 加数据亮点横条 | Taste | P5 | 信任信号前移，第一屏展示核心数据 | 保持纯文字 Hero |
