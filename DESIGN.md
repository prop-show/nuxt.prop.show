---
name: prop.show
description: 前端实践的视频与技术速报 — 黄黑板报式的编辑排版
colors:
  signal-yellow: "#F0DB4F"
  ink-gold: "#806400"
  press-black: "#000000"
  paper-white: "#FFFFFF"
  press-ink-900: "oklch(20.5% 0 none)"
  press-ink-800: "oklch(26.9% 0 none)"
  press-ink-700: "oklch(37.1% 0 none)"
  press-ink-500: "oklch(55.6% 0 none)"
  press-ink-300: "oklch(87% 0 none)"
  press-ink-200: "oklch(92.2% 0 none)"
  proof-grey-50: "oklch(98.5% 0 none)"
typography:
  display:
    fontFamily: "system-ui, -apple-system, 'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif"
    fontSize: "3.75rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  page-title:
    fontFamily: "system-ui, -apple-system, 'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif"
    fontSize: "3rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  detail-title:
    fontFamily: "system-ui, -apple-system, 'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif"
    fontSize: "2.5rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  section:
    fontFamily: "system-ui, -apple-system, 'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif"
    fontSize: "1.875rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.025em"
  item:
    fontFamily: "system-ui, -apple-system, 'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1.4
  body:
    fontFamily: "system-ui, -apple-system, 'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.75
  prose:
    fontFamily: "system-ui, -apple-system, 'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 2
  label:
    fontFamily: "system-ui, -apple-system, 'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.85
  tabular:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.85
rounded:
  none: "0px"
  sm: "3.2px"
  md: "4.8px"
spacing:
  hairline: "4px"
  tight: "8px"
  control: "12px"
  group: "24px"
  block: "40px"
  section: "64px"
components:
  button-primary:
    backgroundColor: "{colors.signal-yellow}"
    textColor: "{colors.press-black}"
    rounded: "{rounded.sm}"
    height: "36px"
    padding: "0 16px"
  button-primary-lg:
    backgroundColor: "{colors.signal-yellow}"
    textColor: "{colors.press-black}"
    rounded: "{rounded.sm}"
    height: "40px"
    padding: "0 24px"
  button-ink:
    backgroundColor: "{colors.press-black}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.none}"
    height: "48px"
    padding: "0 20px"
  button-outline:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.press-ink-900}"
    rounded: "{rounded.sm}"
    height: "36px"
    padding: "0 16px"
  chip-filter:
    backgroundColor: "transparent"
    textColor: "{colors.press-ink-500}"
    rounded: "{rounded.none}"
    height: "44px"
    padding: "0 12px"
  chip-filter-selected:
    backgroundColor: "{colors.signal-yellow}"
    textColor: "{colors.press-black}"
    rounded: "{rounded.none}"
    height: "44px"
    padding: "0 12px"
  tag:
    backgroundColor: "{colors.proof-grey-50}"
    textColor: "{colors.press-ink-700}"
    rounded: "{rounded.none}"
    height: "24px"
    padding: "2px 8px"
---

# Design System: prop.show

## Overview

**Creative North Star: "The Yellow Broadsheet"**

prop.show 用一张报纸的方式编排前端内容：纸面、油墨、栏宽、发丝线。信号黄是唯一有饱和度的颜色，它出现的地方就是版面在说话的地方——一条最新节目、一个被选中的筛选项。其余部分全是纸白、油墨黑和中性灰阶，靠字号、字重和栏宽建立层级，而不是靠颜色、圆角或投影。它读起来像一个在职开发者整理的工作台，而不是一个营销页面。

排版按访问者的任务分配空间：列表行只放标题、元信息、摘要和真实平台入口；详情页收窄到 48rem 的阅读栏；筛选块压在标题下方，列表则拉开距离。装饰性的纹理、网格底纹、发光边框和渐变文字都不属于这个系统，颜色的稀有本身就是它的分量。

**Key Characteristics:**
- 直角优先：默认 0 圆角，只有头像（3.2px）和 shadcn 自带的按钮/骨架（4.8px）例外
- 1px 发丝线承担全部分隔与描边，没有阴影、没有玻璃、没有光晕
- 信号黄在任一屏只做一块实心面，同一屏内不复用第二处饱和色
- 明暗两套共用一套语义令牌，深色下靠色值分层（`press-ink-700` 描边对 `press-ink-900` 底）
- 中文承担全部导航与操作，不用 9–10px 大写字母眼眉标签

## Colors

一个饱和色（信号黄）+ 一套中性灰阶。所有颜色以语义令牌出现，组件内不自建调色板。

### Primary
- **信号黄 Signal Yellow** (#F0DB4F)：品牌实心面与「被选中」状态。用在家里精选节目面板的底色、选中筛选项的填充、OG 图片的品牌区。填充上一律配黑字。
- **油墨金 Ink Gold** (#806400)：信号黄在浅色背景上的可读替代，用于正文里的强调链接文字和浅色模式的焦点环。品牌填充对白底只有 1.4:1，永远不拿来当小字或描边。

### Neutral
- **油墨黑 Press Black** (#000000)：印刷本体。标题高亮色、黑底按钮、黄面板上的文字。
- **纸白 Paper White** (#FFFFFF)：浅色模式的画布。
- **版心底 Press Ink 900** (oklch(20.5% 0 none))：深色模式的画布。
- **版面灰 Press Ink 700** (oklch(37.1% 0 none))：深色模式的描边与浮起面——它和版心底的对比是 1.7:1，是深色下唯一看得见的分层。
- **次级墨 Press Ink 500** (oklch(55.6% 0 none))：浅色模式的正文次要色（元信息、摘要、说明）。
- **校样灰 Proof Grey 50** (oklch(98.5% 0 none))：浅色模式的中性底，标签和代码块的底色来源（`bg-elevated/60`）。

### Named Rules
**The Ink-Gold Rule.** 信号黄只做填充，不做小字。浅色模式下强调文字与焦点环用油墨金 (#806400)，深色模式下才允许用信号黄本身。

**The One Block Rule.** 一屏只给一块饱和色。精选面板是黄色，就不能再有第二个黄色区块；选中筛选项已是实心黄，别的控件就退回描边。

**The Visible Hairline Rule.** 深色模式下描边必须是 `press-ink-700`。`press-ink-800` 对 `press-ink-900` 只有 1.18:1，等于没有线。

## Typography

**Display Font:** 系统无衬线（system-ui → Noto Sans SC / PingFang SC / Microsoft YaHei）
**Body Font:** 同一套系统无衬线
**Label/Mono Font:** 等宽仅用于集数编号与代码（`ui-monospace`），其余数字用 `tabular-nums`

**Character:** 一套字体走完全站：粗体承担层级，常规字重承担阅读。层级来自字号跳档（60 / 48 / 30 / 22 / 16 / 13），不来自第二个字族或大写变形。

### Hierarchy
- **Display** (700, 60px/1.15, -0.025em)：首页主张句，只出现一次。
- **Page Title** (700, 32px → 40px → 48px, 1.2)：每个页面的 h1，与站标同一条左侧导轨。
- **Detail Title** (700, 28px → 32px → 40px, 1.3)：视频/速报/作品详情的 h1，比页面标题降一档，因为上方还有返回链接与元信息。
- **Section** (700, 24px → 30px, 1.3)：区块标题。省略它而不是写一个与 h1 重复的标题。
- **Item** (700, 22px/1.4)：列表行的标题，永远是该行最先被读到的元素。
- **Body** (400, 16px/28px)：说明、摘要；详情页正文升到 18px/36px，阅读栏宽 48rem。
- **Label** (400, 13px/24px, muted)：日期、期数、分类、平台名；数字加 `tabular-nums`。

### Named Rules
**The No-Eyebrow Rule.** 标题上方不加小字标签。分类、类型这类元信息放在标题下方，作为 13px 的次要行——工作流行与视频行用同一种语序：标题 → 元信息 → 摘要 → 标签/平台。

**The Quiet Count Rule.** 列表的计数（`共 27 期视频`）是 14px muted 的说明行，贴在自己的规则线上方 12px，不升级为标题。

## Layout

**Spatial model:** 全站一个居中容器 `max-w-6xl`（72rem），左右内边距 16 / 24 / 32px，桌面内容栏 1088px。详情页收窄到 `max-w-3xl`（48rem）的阅读栏。归档页与关于页不另设宽度——没有第二个容器宽度。

**Rhythm:** 展示型区块之间 64px；归档页的标题与筛选块属于同一组（32px），列表单独拉开（64px），分页贴着列表（40px）；列表行内部 28px 上下留白。4px 为基础步长。

**Density:** 列表行是唯一的高密度区域（标题 + 元信息 + 最多两行摘要 + 平台行）。归档页的筛选块压在标题下方，不占用首屏之外的空间。

**Responsive:** 390 / 768 / 1440 三档验证。双栏（精选面板 1fr+20rem、创作团队 2 栏、制作原则 2 栏）在中等宽度折成单栏；导航在 `md` 以下收进页面内的抽屉，筛选块保持 44px 触控高度。

## Elevation & Depth

**纯平。** 系统里没有阴影层级：分隔是 1px 发丝线，浮起是色值阶差（浅灰纸面 `bg-elevated/55` 与悬停轻微上浮 `2px`）。深色模式下描边与浮起面都取 `press-ink-700`，靠 1.7:1 的可见差与画布分开；浅色模式用 `press-ink-200` 描边、`proof-grey-50` 浮起。

### Named Rules
**The Flat-By-Default Rule.** 需要强调一个面时，先试色值阶差与发丝线，再试轻盈的位移反馈（`translateY(-2px)`）。不加阴影、不加玻璃模糊、不加光晕。

## Shapes

直角构成：0 圆角是默认值，1px 直线与浅灰纸面是主要的分层手段。例外只有三处——头像与按钮 3.2px（`rounded-sm`）、骨架默认圆角与空状态容器。

没有左侧色条、没有超大圆角卡片、没有胶囊。图片与面板保持矩形，图标统一 Tabler 线性描边（16 / 20px，默认 2 描边），不混入第二套图标语汇。

## Components

### Buttons
- **Shape:** 近直角（`rounded-sm`，3.2px）；首屏封面跨页内的主 CTA 与标签芯片为 0 圆角。
- **Primary:** 信号黄底、黑字、36px 高（`px-4`）、14px/500；大号 40–48px。hover 降到 90% 不透明，active 缩到 0.97。
- **Outline:** 1px 描边 + 背景色、无阴影，hover 换成中性浮起面；用于「全部速报」「浏览视频」等次级操作。
- **Focus:** `focus-visible` 用 3px 的 `ring-ring/50`（浅色即油墨金），从不使用信号黄填充作为焦点指示。

### Editorial Tab Rail & Tag Tray（分类/作者与标签切换）
- **Tab Rail（分类 / 作者）：** 去掉矩形方框描边，改为贴在底部 1px 发丝线上的开放式索引标签栏（最小触控高度 `44px`）。每一项带轻量等宽计数（如 `全部 27`、`Wei 5`）；选中态为粗体高亮文字 + 贴底 `3px` 信号黄指示条；清除筛选操作位于导轨右侧。
- **Tag Tray（视频标签）：** 收进同一条控制导轨右侧的「标签」切换按钮（带旋转箭头与当前选中标签黄标）。点开后下方展开浅灰纸面托盘（`bg-elevated/55`），内部为无描边纸白标签芯片，按命中数倒序排列；选中态为实心信号黄 + 黑字 + `×` 快捷取消，选完保持展开并将焦点交回对应标签。

### Cards / Containers
- **Corner Style:** 0 圆角。
- **Studio Tinted Card:** 浅灰纸面（`bg-elevated/55`，hover 切换 `bg-elevated` 并轻盈上浮 `2px`，无描边无投影）——用于首页「工作室作品」、`/works` 2 列作品网格、`/about` 创作团队卡、`/design-assets` 使用规则卡与详情操作区。
- **Editorial Spread:** 上下两条发丝线 + 列间竖向发丝线（`border-y divide-y md:divide-x md:divide-y-0`）——用于首页 3 列「最近节目」与 `/about` 3 列「节目频道」，开放留白、无四边硬框。
- **Shadow Strategy:** 无，见 Elevation。

### Inputs / Fields
项目没有表单输入。筛选与分页用索引导轨、托盘按钮和链接表达状态，走 URL 查询参数。

### Navigation
- **Style:** 顶栏高 72px，底部一条发丝线；导航项 14px/500，左右 12px 内边距，最小高度 44px。
- **Active:** 文字转 `text-highlighted` + 700，并加 2px 信号黄下划线、偏移 8px——与归档索引导轨一脉相承。
- **Mobile:** `md` 以下收进顶栏按钮打开的纯平不透明抽屉（无阴影），内部对齐主内容导轨并用发丝线分隔，条目最小高度 48px。

### Archive Row & Studio Grid（归档展示）
- **视频归档行：** 左侧 4.5rem 细体等宽大号期号导轨（`27 / 期`，hover 点亮强调色）+ 右侧「标题 → 分类/系列元信息 → 最多两行摘要 → 平台图标行」。
- **速报归档行：** 左侧等宽日期列 + 右侧「`周报` 信号黄徽标（如有）+ 标题 → 摘要」+ 右侧箭头，与首页速报电报流同源。
- **作品归档网格：** 桌面端 2 列浅灰纸面工作室卡片（类型 → 标题 → 摘要 → 标签 → 底部分隔作者栏与箭头），移动端单列。
- **系列索引目录（`/series/yisi`）：** 顶部为不对称封面跨页 + 右侧 5 阶段交互式「课程路线图」；下方目录按 `series-config.ts` 切组，阶段条带带 `01`–`05` 编号与集数统计，单集为紧凑横栏（`EP.xx` + 标题 + 平台入口）。

### Homepage Spread（首页杂志节奏）
- **报头 + 封面跨页（`PodcastHero`）：** 一行紧凑频道报头（像素黄点 + 定位 + 实时数量统计），下方为竖线切分的不对称封面跨页——左侧为最新一期导读与直达观看入口，右侧为信号黄「乙巳实战系列」专题卡（内嵌 5 个编号课程阶段芯片）。
- **一屏一节奏：** 3 列开放式「最近节目」跨页（细体大号期号） → 左栏导语 + 右栏简讯的「前端速报」不对称双栏 → 3 列浅灰「工作室作品」+ 杂志版权页风格的「出品与维护」主创栏。

### Code Block（标记块）
浅色下靠 1px 发丝线分层、无底色（`rounded-none`）：Shiki 的 github-light token 对白底只有 4.57:1，任何灰底都会把它拖到 AA 以下。深色下用 `--surface-elevated` 作底色，token 对比充足。提示块 `.content-alert` 统一使用语义焦点环描边（`border-ring`）配淡黄强调底，保证明暗对比度。

## Do's and Don'ts

### Do:
- **Do** 让信号黄每屏只出现一次实心块，其余部分保持纸白/版面灰。
- **Do** 每个可点元素留出至少 44px 的命中区，字号不变（`min-h-11` + 负外边距补偿）。
- **Do** 用 1px 发丝线和色值阶差表达层级；深色描边取 `press-ink-700`（1.7:1）。
- **Do** 浅色模式把强调文字和焦点环放在油墨金 #806400（对白底 4.9:1）。
- **Do** 保持 0 圆角，例外只有 3.2px 头像与 shadcn 出厂的 4.8px。
- **Do** 列表行统一语序：标题 → 元信息 → 摘要 → 标签/平台；元信息永远在标题下方。
- **Do** 列表计数作为 14px muted 说明行，贴着规则线，不写成第二个标题。

### Don't:
- **Don't** 用信号黄做小字、图标或描边（白底 1.4:1，不可读）。
- **Don't** 给列表行、说明块或面板加左侧色条。
- **Don't** 加渐变文字、玻璃模糊、零偏移的彩色光晕，或把 `shadow-xs` 扩散到按钮之外。
- **Don't** 在标题上方加小号大写标签（eyebrow），也不要用 9–10px 字号的标签行。
- **Don't** 引入第二套图标风格、第二套圆角尺度或第二个容器宽度。
- **Don't** 用装饰纹理、网格底纹或大号字母填充空白区域。
