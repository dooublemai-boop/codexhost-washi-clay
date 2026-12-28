# 素笺陶墨 / Washi & Clay

> Tactile paper surfaces and mineral-pigment semantic typography for **Codex Desktop** and **CH Web / PWA**.  
> 面向 **Codex Desktop** 与 **CH Web / PWA** 的手作纸质感与矿物颜料语义排版主题套装。

---

## ✨ Features / 核心特性

- **Three Curated Paper Palettes / 内置三套东方纸韵色板（均含浅色纸面与深色墨纸）**
  1. **素笺陶墨 · Washi & Clay（Flagship Default / 主打默认）**：象牙棉纸与窑变黑陶底面，暖陶印墨与矿物颜料语义色，书房出版物般从容耐看。
  2. **拾光手账 · Atelier Folio**：乳白道林纸与暮色皮面，暖珀荧光批注与鲜明指标着色，扫读效率拉满。
  3. **砚纸青釉 · Ink & Celadon**：玉版宣纸与歙砚墨灰，宋瓷青釉搭配朱砂小印，冷暖平衡、长时间编码格外护眼。
- **Independent Light & Dark Custom Color Studio / 浅深独立自定义调色工作台**
  - Adjust the **paper base surface** via quick paper swatches, a direct color picker, and **Hue / Saturation / Lightness** sliders; sidebars, elevated cards, bubbles, code blocks, tables, and borders harmonize automatically with a live WCAG contrast readout.
  - Customize **primary accent, headings (H1 / H2 / H3), body & secondary copy, bold emphasis, inline code tags, blockquote rail & surface, text selection highlight, and metric colors**, with sticky live specimen preview and JSON preset export/import.
- **Editorial Semantic Coloring / 输出内容语义色彩分层**
  - Multi-level headings with subtle rule/accent bars, terracotta/celadon list markers, folio margin-note blockquotes, paper-tag inline code, mineral syntax highlighting (`--shiki-*`), and publication-style tables.
- **Zero-DOM-Mutation Metric Coloring / 零 DOM 侵入数据自动着色（默认开启）**
  - Powered by the native CSS Custom Highlight API (`CSS.highlights`).
  - Automatically colors positive deltas (`+24.8%`), negative deltas (`-41.5%`), numeric metrics (`62ms`, `99.4%`, `¥1,280`), table numbers, and version strings (`v1.0.0`) without inserting any DOM nodes, keeping streaming output and copy-paste untouched.
- **Customizable Typography & Paper Grain / 排版与纸纹自定义**
  - Bold emphasis modes: **Mineral Ink / Highlighter / Classic**.
  - Windows-safe typography presets (avoiding jagged bitmap SimSun): **Mixed Editorial / Warm Sans / Editorial Serif**.
  - Toggleable lightweight SVG paper grain: **Off / Fine Cotton / Handmade / Heavy Washi**.
- **Cross-Platform & Pure Frontend / 双端统一 · 零后台进程**
  - Manifest v2 extension supporting `desktop`, `web`, and `page` with shared Host settings and instant **Native** fallback.

---

## 📦 Installation / 安装方式

### Option A: Local Directory / 本机目录导入（开发与测试）
1. Open **CodexHost → Plugins → Import / 插件 → 导入本地目录或 ZIP**。
2. Select this repository folder (or the packaged `washi-clay-2.0.0.zip`).
3. Enable **Washi & Clay (素笺陶墨)** and open its **Washi & Clay** settings page to switch palettes and preferences.

### Option B: Stable Release / 正式发布包
1. Download `washi-clay-2.0.0.zip` from the [GitHub Releases](https://github.com/dooublemai-boop/codexhost-washi-clay/releases).
2. Open **CodexHost → Plugins → Import / 插件 → 导入本地目录或 ZIP** and select the ZIP.
3. Enable **Washi & Clay (素笺陶墨)** and open its settings page.

The source repository is [dooublemai-boop/codexhost-washi-clay](https://github.com/dooublemai-boop/codexhost-washi-clay). Marketplace submissions and listing status are tracked in the [official extension registry](https://github.com/BytePioneer-AI/codexhost-extensions-registry).

源码仓库为 [dooublemai-boop/codexhost-washi-clay](https://github.com/dooublemai-boop/codexhost-washi-clay)，市场投稿与上架状态见[官方扩展市场索引仓库](https://github.com/BytePioneer-AI/codexhost-extensions-registry)。

---

## 🗂 Package Layout / 目录结构

```text
washi-clay/
├── manifest.json           # Host Extension v2 manifest (desktop + web + page)
├── desktop.js              # Codex Desktop classic script activator + metric highlighter
├── desktop.css             # Codex Desktop theme & semantic styles
├── web/
│   ├── index.mjs           # CH Web / PWA ESM activator
│   └── style.css           # CH Web theme, Shiki palette & semantic styles
├── page/
│   ├── index.mjs           # Cross-platform settings & live specimen page
│   └── style.css           # Settings page stylesheet
├── shared/
│   ├── config.mjs          # Shared preference schema, sanitizer & preset JSON codec
│   ├── palette.mjs         # Deterministic HSL surface derivation & CSS override builder
│   └── highlighter.mjs     # Zero-DOM-mutation CSS.highlights engine
└── assets/
    ├── icon.png
    ├── preview-washi-light.png
    ├── preview-washi-dark.png
    ├── preview-celadon-dark.png
    └── preview-settings.png
```

## 📄 License

[MIT](./LICENSE)
