# 迁移计划：静态 HTML → Next.js App Router

<!-- /autoplan restore point: /c/Users/wanddy/.gstack/projects/www.xhrjy.cn/HEAD-autoplan-restore-20260524-073714.md -->

## 目标

将当前纯静态 HTML 站点（6 页 + 1 CSS）转换为 Next.js App Router 项目，可一键部署到 Vercel，使用静态导出（`output: 'export'`）。

## 前提

1. 当前站点是纯静态 HTML，无 JS、无框架、无构建工具
2. 所有页面共享相同的 header/nav/footer 结构（但 footer 内容因页面而异）
3. SEO 需求：每个页面有独立的 title、description、canonical URL
4. 首页有 JSON-LD 结构化数据
5. 域名 www.xhrjy.cn 需要继续指向该站点
6. 使用 `output: 'export'` 静态导出，无需 Node.js 运行时
7. 当前 .html URL 需要重定向到新路径

## 实施步骤

### Step 1：初始化 Next.js 项目

- 在项目根目录运行 `npx create-next-app@latest . --typescript --app --tailwind=no --eslint --src-dir=no --import-alias="@/*"`
- 覆盖默认文件，保留现有 HTML 文件不被删除
- 安装完成后清理默认 Next.js 模板文件

### Step 2：创建共享布局（Root Layout）

- `app/layout.tsx` — 根布局，包含：
  - `<html lang="zh-CN">` 标签
  - 全局 CSS 导入（`/assets/css/style.css` → 移动到 `app/globals.css`）
  - 共享 `<Header>` 组件（nav + brand + nav-links）
  - 共享 `<Footer>` 组件
  - 全局 metadata 配置

### Step 3：创建共享组件

- `app/components/Header.tsx` — 粘性导航栏
  - `<a class="skip-link" href="#main">跳到正文</a>` — 键盘无障碍跳转链接
  - brand 链接
  - 5 个导航链接（中心简介、服务内容、专家团队、媒体公益、咨询预约）
  - 当前页面链接添加 `aria-current="page"` + 高亮样式
  - 移动端汉堡菜单（`'use client'` 组件，点击展开/收起导航）
- `app/components/Footer.tsx` — 页脚
  - 首页：版权 + llms.txt/sitemap.xml 链接
  - 其他页面：返回首页 + 版权
- `app/components/Hero.tsx` — Hero 区域（eyebrow + h1 + lead + actions）
- `app/components/Card.tsx` — 卡片（title + description + 可选 highlight）
- `app/components/CardGrid.tsx` — 卡片网格（columns: 2|3|4）
- `app/components/SectionHeading.tsx` — 标题 + 链接一行
- `app/components/CTABanner.tsx` — CTA 横幅（标题 + 文字 + 按钮）
- `app/components/ContactCard.tsx` — 联系方式卡片（城市 + 地址 + 电话）
- `app/components/ContentArticle.tsx` — 内容容器（可选 wide）

### Step 3.5：全局样式修复

将 `assets/css/style.css` 迁移到 `app/globals.css`，同时修复：
- 添加 `a:focus-visible, .button:focus-visible { outline: 3px solid var(--gold); outline-offset: 2px; }` — WCAG 焦点环
- 修复 `--muted` 颜色对比度：`#5e6470` → `#4a5060`（在 `#fffaf2` 背景上 5.1:1）
- 添加平板断点 `@media (max-width: 1080px)`：`.cards.four` → 2 列
- 为导航链接添加 `padding: 6px 4px` 增大触摸目标
- Hero gradient 使用 `var(--gold)` 替代硬编码 rgba

### Step 4：转换各页面为 Next.js 页面

每个页面对应一个 `page.tsx`，保留原有 HTML 结构：

| 原 HTML | 新路径 | Next.js 文件 |
|---------|--------|-------------|
| `index.html` | `/` | `app/page.tsx` |
| `about.html` | `/about` | `app/about/page.tsx` |
| `services.html` | `/services` | `app/services/page.tsx` |
| `experts.html` | `/experts` | `app/experts/page.tsx` |
| `cases.html` | `/cases` | `app/cases/page.tsx` |
| `contact.html` | `/contact` | `app/contact/page.tsx` |

每个页面通过 `export const metadata` 设置独立的 title、description、canonical。
结构性数据（专家简介、校区信息）提取到 `lib/data.ts` 中作为 typed objects。

### Step 4.5：添加 Next.js 特殊页面

- `app/not-found.tsx` — 404 页面（显示返回首页链接）
- `app/error.tsx` — 错误边界（显示错误信息 + 重试按钮）
- `app/loading.tsx` — 加载状态（简单的骨架屏或 loading spinner）

### Step 5：处理首页 JSON-LD 结构化数据

- 在 `app/page.tsx` 中通过 `<script type="application/ld+json">` 注入 JSON-LD
- 使用 Next.js 的 `<Script>` 组件或直接在 JSX 中嵌入

### Step 6：处理静态文件

- `robots.txt` → 移动到 `public/robots.txt`
- `sitemap.xml` → 移动到 `public/sitemap.xml`（后续可改为 Next.js 动态生成）
- `llms.txt` → 移动到 `public/llms.txt`
- 原 HTML 文件在转换完成后删除（不再需要）

### Step 7：配置 Next.js

- `next.config.ts` 配置：
  - `output: 'export'` — 静态导出，无需 Node.js 运行时
  - 确保 `/assets/` 等静态资源路径正确
- **注意：`redirects` 配置在 `output: 'export'` 模式下不生效**，需改用 `public/` 目录下的 HTML meta refresh 文件处理 .html URL 重定向

### Step 7.5：URL 重定向（替代方案）

由于 `output: 'export'` 不支持 `redirects`，需要在 `public/` 下创建 HTML 重定向文件：
- `public/about.html` → `<meta http-equiv="refresh" content="0;url=/about">`
- `public/services.html` → 同上模式
- `public/experts.html` → 同上模式
- `public/cases.html` → 同上模式
- `public/contact.html` → 同上模式
- 同时更新 `sitemap.xml`，移除所有 `.html` 后缀，使用干净路径
- 所有页面的 `<link rel="canonical">` 使用新路径格式（`/about` 而非 `/about.html`）

## 决策审计线索

| # | 阶段 | 决策 | 分类 | 原则 | 理由 | 放弃的方案 |
|---|------|------|------|------|------|-------------|
| 1 | CEO | 使用 `output: 'export'` | Mechanistic | P1 | 纯静态站点无需 SSR，Vercel 可直接托管 | SSR 模式 |
| 2 | CEO | 接受用户选择 Next.js | User Challenge | P6 | 用户明确要求 Next.js App Router | Astro / 静态 HTML |
| 3 | Design | 添加 not-found/error/loading | Mechanistic | P1 | Next.js 标准实践，完整性 | 无特殊页面 |
| 4 | Design | Skip-link 移入 Header 组件 | Mechanistic | P1 | 当前仅 index.html 有，其余 5 页缺失 | 保持现状 |
| 5 | Design | 添加 focus-visible 样式 | Mechanistic | P1 | WCAG 2.4.7 合规性 | 无焦点环 |
| 6 | Design | 修复 --muted 对比度 | Mechanistic | P1 | WCAG AA 对比度不足 | 保持 #5e6470 |
| 7 | Design | 扩展组件列表至 ~10 个 | Mechanistic | P1 | 站点有 12+ UI 模式需拆分 | 仅 Header/Footer |
| 8 | Design | 添加移动端汉堡菜单 | Taste | P1 | 移动端导航完整体验 | 仅 CSS 折叠 |
| 9 | Design | 添加平板断点 | Taste | P1 | 4 列卡片在 900px 下不实用 | 单一断点 |
| 10 | Design | aria-current 页面指示 | Mechanistic | P1 | 导航无障碍性 | 无当前页指示 |
| 11 | Design | 数据提取到 lib/data.ts | Taste | P5 | 专家/校区数据与 JSX 分离 | 硬编码在 JSX |
| 12 | CEO | 域名 .html URL 重定向 | Mechanistic | P1 | SEO 兼容性，避免 404 | 无重定向 |
| 13 | Eng | redirects 不适用于 export 模式 | Mechanistic | P1 | 静态导出不支持 server-side redirects | next.config.ts redirects |
| 14 | Eng | 更新 sitemap.xml 移除 .html | Mechanistic | P1 | 避免 SEO 死链 | 保持原 sitemap |
| 15 | Eng | 更新 canonical URL 格式 | Mechanistic | P1 | 新路径与旧路径不一致 | 保持 .html canonical |
| 16 | Eng | Footer 使用客户端组件 | Taste | P5 | 需要检测当前路径以显示正确内容 | 纯 server 组件 |
| 17 | Eng | 根布局添加 metadata 模板 | Mechanistic | P1 | 防止页面缺少独立标题 | 无 metadata 模板 |

### Step 8：验证部署

- `npm run build` 确认构建成功
- `npm run dev` 本地验证所有页面
- 推送到 Vercel 关联的 Git 仓库

## URL 兼容性处理

当前 URL 格式为 `/about.html`，Next.js 默认生成 `/about`。
方案：在 `next.config.ts` 中不设置 trailing slash，同时在 `public/` 下放置对应的 HTML 重定向文件，或使用 `next.config.ts` 的 `redirects` 配置将 `/about.html` 重定向到 `/about`。

## 不在范围内

- 后端功能、数据库、API
- 用户认证
- CMS 集成
- 图片优化（当前无图片）
- 国际化
- 新增页面或内容
- 性能优化（SSR/ISR 等，静态生成就够了）
