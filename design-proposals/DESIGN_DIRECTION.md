# UFO Declassified — UI/UX 垂直升级方向（签核稿）

> 方法：`vertical-ui-ux-elevation`，配合 `frontend-design` 与 Modern Web Guidance。
> 当前阶段：仅独立样板，不修改 `src/`、线上路由、SEO/GEO、JSON-LD、 canonical、sitemap、llms.txt 或 Cloudflare 配置。

## 1. 核心判断

这个站的差异化不是“UFO 科幻”，而是**把分散的政府公开文件变成可检索、可交叉核对、知道证据边界的公共档案**。

因此视觉主角应从飞碟、星空、霓虹终端，转为：

- 原始档案纸张、微缩胶片、传感器镜头、录像截帧；
- 记录编号、机构、年份、批次、地点精度、证据标签；
- “真实档案 / 数字重建 / 氛围插图”三种视觉来源的明确区分。

**垂直视觉隐喻：Archival Evidence Light Table × Sensor Reconstruction Plate（档案证据灯箱 × 传感器重建图版）。**

## 2. 主要 UX / UI 审计结论

### 优先修复

1. **首屏后的大块空白**：本地预览中 Beehiiv 区域只显示标题与说明，第三方表单主体未出现，下一段内容被推到约 3200px 附近。位置：`src/components/NewsletterSignup.astro:38-46`。后续应做固定合理高度的内联表单或加载失败回退，避免第三方嵌入撑出空白。
2. **视觉语义偏离内容信任**：`hero-bg.webp` 的飞碟山谷与 Orbitron、扫描线、雷达动效更像娱乐科幻站，弱化“可核实公共档案”的定位。
3. **视觉疲劳**：全站大量同质 `doc-card`、玻璃边框、HUD 角标、全大写等宽标签和 `//` 标题，内容之间缺少主次。
4. **正文与导航可读性**：桌面导航、元信息和卡片说明普遍偏小、偏窄、字距过大；移动端正文阅读与点击目标应优先于装饰。
5. **真实证据没有成为主角**：项目已有档案扫描、NASA/FBI 图片、DOD/DOW 视频帧，但首页首屏主要被生成氛围图占据。

### 后续交互升级（签核后实施）

- 文档库的年份下拉超过 15 项时改为可输入 combobox，并保留原生 `<select>` 的无障碍回退。
- 筛选状态支持复制范围链接；只改 query string，不改 canonical。
- 长文按文章主题配 1 个真正有用的微工具，例如“原始记录 / 媒体报道 / 数字重建核对清单”“时间线证据对照”“地点精度检查”。
- 订阅区保留原有表单字段与提交能力，修空白与失败回退；不为了视觉牺牲可用性。

## 3. 设计 Token

### 材料色板

| Token | 色值 | 用途 |
|---|---|---|
| Carbon Archive | `#101512` | 主表面；所有生成图版锁定此背景 |
| Archival Ink | `#E7E4D8` | 主文字；对主表面 14.49:1 |
| Dust Mylar | `#A7B0A6` | 次要文字；对主表面 8.26:1 |
| Oxidized Teal | `#78A69D` | 当前状态、证据路径、焦点 |
| Stamp Vermilion | `#C56A56` | 批次、警示与少量印章色 |
| Film Amber | `#D0AE6D` | 数字、尺度与重点读数 |
| Ledger Paper | `#D8D0BC` | 长文与发布摘要阅读表面 |
| Border Graphite | `#66736A` | 输入边界；对主表面 3.71:1 |

### 字体

- 展示与长文：`@fontsource-variable/newsreader`，本地自托管。档案标题有编辑感，但不做报纸式密集分栏。
- UI 与数据：`@fontsource-variable/archivo`，本地自托管；数字仅启用 `font-variant-numeric: tabular-nums`。
- 不再加载 Google Fonts；不把等宽字体用于导航、按钮、 eyebrow 或普通标签。

### 布局

桌面：12 栏，最大 1280px。Hero 左 6–7 栏放原始 H1、说明、搜索和 CTA，右 5–6 栏为可切换证据灯箱。移动端先文字与搜索，再证据图版。

```text
┌────────────────────────────────────────────────────────────┐
│ Brand                         Documents  Topics  Tools  Blog │
├────────────────────────────────────────────────────────────┤
│ Release 08 · 43 records indexed          Read first look   │
│                                                            │
│ Declassified UFO             ┌──────────────────────────┐  │
│ Documents                    │ generated material plate │  │
│ 394 PURSUE UAP Files         │ + authentic FBI file     │  │
│ Search the public archive    │ + dynamic SVG datums     │  │
│ [ search records__________ ] │ [Document|Sensor|Context]│  │
│ [View release] [Full index]  └──────────────────────────┘  │
│ 394 records  432 files  119 videos  8 audio  11 agencies  │
├────────────────────────────────────────────────────────────┤
│ Release 08 summary        │ real media / generated panorama│
│ source + method + counts  │ source caption + SVG scale     │
└────────────────────────────────────────────────────────────┘
```

对齐：标题、正文、搜索均左对齐；长文行宽控制在 68–78 字符；不使用居中叠居中的首屏。

## 4. 图版与动态 SVG 融合规则

1. 三张真实生成图版全部零文字、零数字、零边框、零网格线，背景锁定 `#101512`。
2. 图版只提供材质与空间，不生成假档案文字、假公章、假 UFO 证据。
3. 真正的记录编号、年份、机构、刻度和定位框由 HTML/SVG 渲染，保证清晰、可选中、可随交互更新。
4. 暗表面使用软边缘 mask，避免矩形图片光晕；切片输出 WebP，卡片 15–35KB，Hero 70–110KB。
5. 首屏只有一张 LCP 图片 `fetchpriority="high"`；所有图片显式 `width` / `height`，其余图片懒加载。
6. 纯 CSS radio 切换 Document / Sensor / Context 图层；无 JS、无外部字体、尊重 reduced-motion 与键盘焦点。

## 5. 反模板复核

- 不沿用“黑底 + 单一酸性绿 / 青色霓虹”的通用 UFO 终端；改为纸、胶片、氧化金属与印章红四种材料线索。
- 不做满页圆角 SaaS 卡片；结构来自档案目录、卷宗索引与证据尺度。
- 不使用 `[01]`、`//`、装饰性全大写 eyebrow；编号只在真实批次和记录编号中出现。
- 不让每个区块都有漂浮、 glitch、扫描线；只保留用户切换证据图层时的明确反馈。
- 不用 generic 大字数字 + 渐变首屏；最有辨识度的元素是可操作的“真实证据灯箱”。

## 6. 不动 SEO/GEO 的实施边界

后续生产改版仅调整展示组件、CSS、本地字体与静态图片：

- 保留所有 URL、slug、内部链接、H1–H3 文本与顺序、Direct Answer、表格、FAQ、引用块和 JSON-LD。
- 保留 Astro 静态输出、React islands 的现有数据流，不引入全局客户端水合。
- 不修改 robots、llms.txt、sitemap、redirect、canonical、noindex、metadata 或 Worker。
- 生成 WebP 全部放静态目录，不增加 Worker CPU、Durable Object 或 R2 缓存机制。
