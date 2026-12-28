import {
  DEFAULT_PREFS,
  EMPTY_SCHEME_CUSTOM,
  clonePrefs,
  countSchemeCustom,
  exportPresetJson,
  importPresetJson,
  prefsEqual,
  readPrefs,
  resolveScheme,
  serializePrefsForStorage,
} from '../shared/config.mjs';
import {
  LIGHT_RANGE,
  PAPER_SWATCHES,
  clamp,
  contrastRatio,
  hexToHsl,
  hslToHex,
  normalizeHex,
  resolveThemeTokens,
} from '../shared/palette.mjs';

const COPY = {
  zh: {
    kicker: '01 / 纸韵外观套装',
    title: '素笺陶墨',
    intro: '手作纸质感与矿物颜料语义排版：内置三套东方纸韵预设，并支持浅/深色独立调色（纸面色调/饱和度/明度、标题、正文、加粗、行内代码、引用与选区高亮）。',
    paletteLabel: '纸韵基础预设',
    paletteHint: '作为底色与语义配色的起点',
    flagship: '主打',
    pWashi: '素笺陶墨',
    pWashiDesc: '象牙棉纸 × 窑变黑陶 · 书房出版物气质',
    pFolio: '拾光手账',
    pFolioDesc: '乳白道林纸 × 暮色皮面 · 手账批注最鲜明',
    pCeladon: '砚纸青釉',
    pCeladonDesc: '玉版宣纸 × 宋瓷青釉 × 朱砂印 · 冷暖护眼',
    modeLabel: '生效明暗模式',
    mFollow: '跟随宿主',
    mLight: '浅色纸面',
    mDark: '深色墨纸',
    mNative: '原生',
    studioLabel: '自定义调色工作台',
    studioHint: '浅色与深色分别保存，互不串色',
    editLight: '浅色纸面',
    editDark: '深色墨纸',
    resetScheme: '重置本模式',
    canvasTitle: '纸面底色调整',
    canvasPickTitle: '直接取底色',
    canvasReset: '恢复预设底色',
    hueLabel: '色调 Hue',
    satLabel: '饱和度 Sat',
    lightLabel: '明度 Light',
    contrastLabel: '正文对比度',
    contrastAAA: '极佳 AAA',
    contrastAA: '清晰 AA',
    contrastLow: '偏低，建议调深或调浅',
    coreColorsTitle: '常用标题与文案配色',
    cAccent: '主强调色',
    cAccentSub: '竖线 / 序号 / 焦点',
    cHeading: '主标题 (H2)',
    cHeadingSub: '章节标题颜色',
    cInk: '正文墨色',
    cInkSub: '主体阅读文案',
    cSecondarySub: '引用与辅助说明',
    cStrong: '重点加粗',
    cStrongSub: '印墨 / 荧光批注',
    cInlineCode: '行内代码',
    cInlineCodeSub: '纸签文字与边框',
    cQuoteBar: '引用竖线',
    cQuoteBarSub: '引用块强调边线',
    cSelection: '选区高亮',
    cSelectionSub: '选中文字底色',
    advSummary: '进阶细节配色 & 配方导入导出',
    advSubHeadings: '细分标题、引用与纸签底色',
    cH1: '一级标题 (H1)',
    cH3: '三级标题 (H3)',
    cSecondary: '次级 / 引用文案',
    cQuoteBg: '引用块底色',
    cInlineBg: '行内代码底色',
    advSubData: '数据自动着色四色',
    cDataPos: '正增长 (+)',
    cDataNeg: '负变化 (-)',
    cDataNum: '指标数值',
    cDataVer: '版本号 (v)',
    presetTitle: '配色配方导入 / 导出',
    exportBtn: '复制配方 JSON',
    importToggle: '导入配方',
    importApply: '应用导入配方',
    importPlaceholder: '粘贴先前导出的 JSON 配方…',
    exportedOk: '已复制当前配色配方 JSON 到剪贴板',
    exportFallback: '请手动复制下方配方 JSON',
    importOk: '已载入导入配方，预览满意后点击「保存并应用」生效',
    importErr: '配方 JSON 格式无效，请检查后重试',
    emphasisLabel: '重点加粗风格',
    eInk: '印墨色',
    eMarker: '荧光批注',
    eClassic: '经典纯墨',
    fontLabel: '正文字体预设',
    fMixed: '英衬中黑',
    fSans: '温润无衬线',
    fSerif: '书卷衬线',
    grainLabel: '纸面纹理',
    gOff: '关闭',
    gFine: '细腻棉纸',
    gRich: '手抄纤维',
    gHeavy: '浓韵粗纸',
    dataLabel: '数据自动着色（默认开启）',
    dataHint: '零 DOM 侵入，自动识别涨跌、百分比、耗时、金额与版本号',
    apply: '保存并应用到双端',
    reset: '全部恢复默认',
    loading: '正在读取偏好…',
    saving: '正在保存…',
    pending: '右侧为实时预览，点击「保存并应用到双端」同步 Desktop 与 Web。',
    saved: '已保存并同步双端',
    readError: '未能读取旧配置，将按默认参数预览。',
    saveError: '保存失败，请重试。',
    specimenTitle: '实时阅读标本',
    customBadge: (n) => `已微调 ${n} 项`,
    presetBadge: '预设原色',
    flipLight: '切看浅色',
    flipDark: '切看深色',
    schemeLight: '浅色纸面',
    schemeDark: '深色墨纸',
    resetOneTitle: '恢复此项默认',
    userMsg: '总结本次优化的重点结论与自定义配色预览。',
    ansH1: '素笺陶墨 · 纸韵排版标本',
    ansH2: '性能与阅读层次验收',
    ansP1: '版本 ',
    ansP2: ' 首屏耗时降至 ',
    ansP3: '（',
    ansP4: '），命中率升至 ',
    ansP5: '，预计月省 ',
    ansP6: '；核心结论按你选定的',
    ansStrong: '重点加粗样式',
    ansP7: '醒目呈现，行内标签如 ',
    ansP8: ' 与 ',
    ansP9: '，同时支持',
    ansSel: '自定义选区高亮预览',
    ansP10: '。',
    ansH3: '列表与重点层级',
    li1Strong: '底色可自由调校：',
    li1Text: '调节色调、饱和度与明度时，侧边栏、卡片与表格层次自动联动。',
    li2Strong: '标题与文案可控：',
    li2Text: '多级标题、列表序号、行内代码纸签与引用块皆可独立微调。',
    quote: '纸面克制、层次分明，让长输出像精装手账一样易扫读，也能按个人手感细调成专属纸色。',
    thMod: '评估项',
    thNow: '当前值',
    thDelta: '变化',
    td1: '首屏渲染',
    td2: '缓存命中',
    inputPrefix: '支持自定义底色与',
    inputSel: '选中文字高亮底色',
    inputSuffix: '预览…',
    nativeNote: '已选择「原生」：将完整撤销素笺陶墨的全部样式、自定义调色与数据高亮，恢复宿主默认外观。',
  },
  en: {
    kicker: '01 / TACTILE PAPER SUITE',
    title: 'Washi & Clay',
    intro: 'Tactile paper surfaces and mineral semantic typography: start from three curated palettes and fine-tune Light & Dark independently—paper Hue/Sat/Light, headings, copy, bold, inline code, blockquotes, and selection.',
    paletteLabel: 'Base paper preset',
    paletteHint: 'Starting point for surfaces & semantics',
    flagship: 'FLAGSHIP',
    pWashi: 'Washi & Clay',
    pWashiDesc: 'Ivory cotton paper & kiln charcoal · editorial calm',
    pFolio: 'Atelier Folio',
    pFolioDesc: 'Cream folio paper & warm amber notebook accents',
    pCeladon: 'Ink & Celadon',
    pCeladonDesc: 'Xuan paper, Song celadon glaze & vermilion seal',
    modeLabel: 'Appearance mode',
    mFollow: 'Follow host',
    mLight: 'Light paper',
    mDark: 'Dark ink',
    mNative: 'Native',
    studioLabel: 'Custom color studio',
    studioHint: 'Light & Dark saved separately',
    editLight: 'Light paper',
    editDark: 'Dark ink',
    resetScheme: 'Reset scheme',
    canvasTitle: 'Paper surface tone',
    canvasPickTitle: 'Pick canvas color',
    canvasReset: 'Reset canvas',
    hueLabel: 'Hue',
    satLabel: 'Saturation',
    lightLabel: 'Lightness',
    contrastLabel: 'Body contrast',
    contrastAAA: 'Great AAA',
    contrastAA: 'Good AA',
    contrastLow: 'Low contrast',
    coreColorsTitle: 'Headings, copy & accents',
    cAccent: 'Primary accent',
    cAccentSub: 'Bars / markers / focus',
    cHeading: 'Heading (H2)',
    cHeadingSub: 'Section title ink',
    cInk: 'Body text',
    cInkSub: 'Primary reading copy',
    cSecondarySub: 'Quotes & captions',
    cStrong: 'Bold emphasis',
    cStrongSub: 'Ink / marker base',
    cInlineCode: 'Inline code',
    cInlineCodeSub: 'Paper-tag ink & border',
    cQuoteBar: 'Quote bar',
    cQuoteBarSub: 'Blockquote accent rail',
    cSelection: 'Selection tint',
    cSelectionSub: 'Text selection highlight',
    advSummary: 'Advanced colors & preset import/export',
    advSubHeadings: 'Fine-grained headings, quotes & pills',
    cH1: 'Heading 1 (H1)',
    cH3: 'Heading 3 (H3)',
    cSecondary: 'Secondary / quote copy',
    cQuoteBg: 'Blockquote surface',
    cInlineBg: 'Inline code fill',
    advSubData: 'Metric highlight colors',
    cDataPos: 'Positive (+)',
    cDataNeg: 'Negative (-)',
    cDataNum: 'Numeric metric',
    cDataVer: 'Version (v)',
    presetTitle: 'Preset JSON import / export',
    exportBtn: 'Copy preset JSON',
    importToggle: 'Import JSON',
    importApply: 'Apply imported preset',
    importPlaceholder: 'Paste exported Washi & Clay JSON preset…',
    exportedOk: 'Copied current preset JSON to clipboard',
    exportFallback: 'Copy the preset JSON below',
    importOk: 'Imported preset into live preview—click Save to apply',
    importErr: 'Invalid preset JSON; please check and try again',
    emphasisLabel: 'Bold emphasis',
    eInk: 'Mineral ink',
    eMarker: 'Highlighter',
    eClassic: 'Classic',
    fontLabel: 'Typography preset',
    fMixed: 'Mixed serif',
    fSans: 'Warm sans',
    fSerif: 'Book serif',
    grainLabel: 'Paper grain',
    gOff: 'Off',
    gFine: 'Fine cotton',
    gRich: 'Handmade',
    gHeavy: 'Heavy washi',
    dataLabel: 'Metric auto-coloring (Default On)',
    dataHint: 'Zero-DOM-mutation highlights for deltas, %, units, currency & versions',
    apply: 'Save & apply everywhere',
    reset: 'Reset all',
    loading: 'Loading preferences…',
    saving: 'Saving…',
    pending: 'Live preview on the right. Save to sync Desktop and Web.',
    saved: 'Saved & synced to Desktop and Web',
    readError: 'Could not read saved preferences; showing defaults.',
    saveError: 'Could not save preferences. Please try again.',
    specimenTitle: 'Live reading specimen',
    customBadge: (n) => `${n} custom`,
    presetBadge: 'Preset',
    flipLight: 'Preview Light',
    flipDark: 'Preview Dark',
    schemeLight: 'Light paper',
    schemeDark: 'Dark ink',
    resetOneTitle: 'Reset this color',
    userMsg: 'Summarize key takeaways and preview custom palette tuning.',
    ansH1: 'Washi & Clay · Reading Specimen',
    ansH2: 'Render & Reading Audit',
    ansP1: 'Release ',
    ansP2: ' cuts paint time to ',
    ansP3: ' (',
    ansP4: '), lifting hit rate to ',
    ansP5: ' and saving ',
    ansP6: '/mo. Core points use your ',
    ansStrong: 'bold emphasis style',
    ansP7: ', paired with tags like ',
    ansP8: ' & ',
    ansP9: ', plus ',
    ansSel: 'custom selection tint',
    ansP10: '.',
    ansH3: 'Lists & visual hierarchy',
    li1Strong: 'Adaptive paper base: ',
    li1Text: 'Adjusting hue, saturation, or lightness harmonizes sidebars, cards, and tables automatically.',
    li2Strong: 'Granular ink control: ',
    li2Text: 'Headings, list markers, inline code chips, and blockquotes can all be tailored independently.',
    quote: 'Calm paper surfaces with mineral semantics turn long outputs into readable editorial pages—now tuned to your exact palette.',
    thMod: 'Metric',
    thNow: 'Current',
    thDelta: 'Delta',
    td1: 'First paint',
    td2: 'Cache hit',
    inputPrefix: 'Previewing custom paper & ',
    inputSel: 'selected text highlight',
    inputSuffix: '…',
    nativeNote: 'Native mode removes all Washi & Clay styles, custom colors, and metric highlights, restoring the host default look.',
  },
};

const CORE_COLOR_ITEMS = [
  { key: 'accent', tokenKey: 'accent', labelKey: 'cAccent', subKey: 'cAccentSub', focusTarget: 'accent' },
  { key: 'heading', tokenKey: 'h2', labelKey: 'cHeading', subKey: 'cHeadingSub', focusTarget: 'h2' },
  { key: 'ink', tokenKey: 'ink', labelKey: 'cInk', subKey: 'cInkSub', focusTarget: 'ink' },
  { key: 'secondary', tokenKey: 'secondary', labelKey: 'cSecondary', subKey: 'cSecondarySub', focusTarget: 'quote' },
  { key: 'strong', tokenKey: 'strongInk', labelKey: 'cStrong', subKey: 'cStrongSub', focusTarget: 'strong' },
  { key: 'inlineCode', tokenKey: 'inlineInk', labelKey: 'cInlineCode', subKey: 'cInlineCodeSub', focusTarget: 'inline' },
  { key: 'quoteBar', tokenKey: 'quoteBar', labelKey: 'cQuoteBar', subKey: 'cQuoteBarSub', focusTarget: 'quote' },
  { key: 'selection', tokenKey: 'selectionHex', labelKey: 'cSelection', subKey: 'cSelectionSub', focusTarget: 'selection' },
];

const ADV_TEXT_ITEMS = [
  { key: 'h1', tokenKey: 'h1', labelKey: 'cH1', focusTarget: 'h1' },
  { key: 'h3', tokenKey: 'h3', labelKey: 'cH3', focusTarget: 'h3' },
  { key: 'quoteBg', tokenKey: 'quote', labelKey: 'cQuoteBg', focusTarget: 'quote' },
  { key: 'inlineBg', tokenKey: 'inlineBg', labelKey: 'cInlineBg', focusTarget: 'inline' },
];

const ADV_DATA_ITEMS = [
  { key: 'dataPos', tokenKey: 'dataPosInk', labelKey: 'cDataPos', focusTarget: 'data' },
  { key: 'dataNeg', tokenKey: 'dataNegInk', labelKey: 'cDataNeg', focusTarget: 'data' },
  { key: 'dataNum', tokenKey: 'dataNumInk', labelKey: 'cDataNum', focusTarget: 'data' },
  { key: 'dataVer', tokenKey: 'dataVerInk', labelKey: 'cDataVer', focusTarget: 'data' },
];

const ALL_COLOR_ITEMS = [...CORE_COLOR_ITEMS, ...ADV_TEXT_ITEMS, ...ADV_DATA_ITEMS];
const ADV_KEYS = [...ADV_TEXT_ITEMS, ...ADV_DATA_ITEMS].map((item) => item.key);

function renderColorTiles(items, compact = false) {
  return items
    .map(
      (item) => `
      <div class="wc-color-tile${compact ? ' is-compact' : ''}" data-color-tile="${item.key}" data-focus-target="${item.focusTarget}">
        <label class="wc-color-main">
          <span class="wc-swatch-wrap">
            <input type="color" class="wc-color-input" data-color-key="${item.key}">
            <span class="wc-swatch-dot" data-color-dot="${item.key}"></span>
          </span>
          <span class="wc-color-meta">
            <span class="wc-color-name" data-t="${item.labelKey}"></span>
            ${item.subKey ? `<span class="wc-color-sub" data-t="${item.subKey}"></span>` : ''}
            <span class="wc-color-hex" data-color-hex="${item.key}"></span>
          </span>
        </label>
        <button type="button" class="wc-color-reset" data-color-reset="${item.key}" hidden aria-label="Reset">↺</button>
      </div>`,
    )
    .join('');
}

export function mount(root, api) {
  if (api.signal.aborted) return;

  const doc = root.ownerDocument;
  const panel = doc.createElement('section');
  panel.className = 'wc-page';
  panel.innerHTML = `
    <header class="wc-header">
      <div class="wc-kicker" data-t="kicker"></div>
      <h1 data-t="title"></h1>
      <p data-t="intro"></p>
    </header>
    <div class="wc-workbench">
      <form class="wc-card wc-controls">
        <div class="wc-group">
          <div class="wc-group-head">
            <span class="wc-label" data-t="paletteLabel"></span>
            <span class="wc-hint" data-t="paletteHint"></span>
          </div>
          <div class="wc-palettes">
            <button type="button" class="wc-palette-opt" data-field="palette" data-val="washi-clay">
              <span>
                <span class="wc-palette-name"><span data-t="pWashi"></span><span class="wc-badge-main" data-t="flagship"></span></span>
                <span class="wc-palette-desc" data-t="pWashiDesc"></span>
              </span>
              <span class="wc-dots" aria-hidden="true">
                <i style="background:#f7f3ea"></i><i style="background:#1b1916"></i><i style="background:#c45b38"></i>
              </span>
            </button>
            <button type="button" class="wc-palette-opt" data-field="palette" data-val="atelier-folio">
              <span>
                <span class="wc-palette-name"><span data-t="pFolio"></span></span>
                <span class="wc-palette-desc" data-t="pFolioDesc"></span>
              </span>
              <span class="wc-dots" aria-hidden="true">
                <i style="background:#faf7f0"></i><i style="background:#1e1b17"></i><i style="background:#e8b34e"></i>
              </span>
            </button>
            <button type="button" class="wc-palette-opt" data-field="palette" data-val="ink-celadon">
              <span>
                <span class="wc-palette-name"><span data-t="pCeladon"></span></span>
                <span class="wc-palette-desc" data-t="pCeladonDesc"></span>
              </span>
              <span class="wc-dots" aria-hidden="true">
                <i style="background:#f5f5ef"></i><i style="background:#171a1a"></i><i style="background:#2d736c"></i>
              </span>
            </button>
          </div>
        </div>

        <div class="wc-group">
          <span class="wc-label" data-t="modeLabel"></span>
          <div class="wc-seg">
            <button type="button" class="wc-seg-btn" data-field="mode" data-val="follow" data-t="mFollow"></button>
            <button type="button" class="wc-seg-btn" data-field="mode" data-val="light" data-t="mLight"></button>
            <button type="button" class="wc-seg-btn" data-field="mode" data-val="dark" data-t="mDark"></button>
            <button type="button" class="wc-seg-btn" data-field="mode" data-val="native" data-t="mNative"></button>
          </div>
        </div>

        <div class="wc-studio" data-studio>
          <div class="wc-studio-head">
            <div>
              <span class="wc-label" data-t="studioLabel"></span>
              <span class="wc-palette-desc" data-t="studioHint"></span>
            </div>
            <button type="button" class="wc-mini-btn" data-reset-scheme data-t="resetScheme" hidden></button>
          </div>

          <div class="wc-scheme-tabs" role="tablist">
            <button type="button" class="wc-scheme-tab" data-edit-scheme="light">
              <span class="wc-scheme-dot is-light" aria-hidden="true"></span>
              <span data-t="editLight"></span>
              <span class="wc-count-pill" data-count-light hidden></span>
            </button>
            <button type="button" class="wc-scheme-tab" data-edit-scheme="dark">
              <span class="wc-scheme-dot is-dark" aria-hidden="true"></span>
              <span data-t="editDark"></span>
              <span class="wc-count-pill" data-count-dark hidden></span>
            </button>
          </div>

          <div class="wc-canvas-box">
            <div class="wc-sub-head">
              <div class="wc-sub-title-row">
                <span class="wc-sub-title" data-t="canvasTitle"></span>
                <span class="wc-hex-chip" data-canvas-hex></span>
              </div>
              <div class="wc-canvas-tools">
                <label class="wc-picker-pill" data-canvas-pick-label>
                  <input type="color" class="wc-color-input" data-canvas-picker>
                  <span class="wc-swatch-dot wc-swatch-sm" data-canvas-dot></span>
                  <span data-t="canvasPickTitle"></span>
                </label>
                <button type="button" class="wc-mini-btn" data-reset-canvas data-t="canvasReset" hidden></button>
              </div>
            </div>

            <div class="wc-paper-swatches" data-paper-swatches></div>

            <div class="wc-sliders">
              <label class="wc-slider-row">
                <span class="wc-slider-head">
                  <span data-t="hueLabel"></span>
                  <span class="wc-slider-val" data-val-hue></span>
                </span>
                <input type="range" class="wc-range wc-range-hue" min="0" max="359" step="1" data-slider="canvasHue">
              </label>
              <label class="wc-slider-row">
                <span class="wc-slider-head">
                  <span data-t="satLabel"></span>
                  <span class="wc-slider-val" data-val-sat></span>
                </span>
                <input type="range" class="wc-range wc-range-sat" min="0" max="100" step="1" data-slider="canvasSat">
              </label>
              <label class="wc-slider-row">
                <span class="wc-slider-head">
                  <span data-t="lightLabel"></span>
                  <span class="wc-slider-val" data-val-light></span>
                </span>
                <input type="range" class="wc-range wc-range-light" min="84" max="99" step="1" data-slider="canvasLight">
              </label>
            </div>

            <div class="wc-contrast-bar">
              <span data-t="contrastLabel"></span>
              <span class="wc-contrast-pill" data-contrast-pill></span>
            </div>
          </div>

          <div class="wc-sub-section">
            <span class="wc-sub-title" data-t="coreColorsTitle"></span>
            <div class="wc-color-grid">
              ${renderColorTiles(CORE_COLOR_ITEMS, false)}
            </div>
          </div>

          <details class="wc-advanced" data-advanced>
            <summary class="wc-adv-summary">
              <span data-t="advSummary"></span>
              <span class="wc-count-pill" data-adv-count hidden></span>
            </summary>
            <div class="wc-adv-body">
              <div class="wc-sub-section">
                <span class="wc-sub-caption" data-t="advSubHeadings"></span>
                <div class="wc-color-grid is-compact">
                  ${renderColorTiles(ADV_TEXT_ITEMS, true)}
                </div>
              </div>
              <div class="wc-sub-section">
                <span class="wc-sub-caption" data-t="advSubData"></span>
                <div class="wc-color-grid is-compact">
                  ${renderColorTiles(ADV_DATA_ITEMS, true)}
                </div>
              </div>
              <div class="wc-sub-section wc-preset-box">
                <span class="wc-sub-caption" data-t="presetTitle"></span>
                <div class="wc-preset-actions">
                  <button type="button" class="wc-mini-btn" data-export-preset data-t="exportBtn"></button>
                  <button type="button" class="wc-mini-btn" data-toggle-import data-t="importToggle"></button>
                </div>
                <div class="wc-preset-drawer" data-preset-drawer hidden>
                  <textarea class="wc-preset-textarea" rows="5" spellcheck="false" data-preset-input></textarea>
                  <div class="wc-preset-drawer-actions">
                    <button type="button" class="wc-mini-btn is-accent" data-apply-import data-t="importApply"></button>
                  </div>
                </div>
                <p class="wc-preset-msg" data-preset-msg hidden></p>
              </div>
            </div>
          </details>
        </div>

        <div class="wc-group">
          <span class="wc-label" data-t="emphasisLabel"></span>
          <div class="wc-seg">
            <button type="button" class="wc-seg-btn" data-field="emphasis" data-val="ink" data-t="eInk"></button>
            <button type="button" class="wc-seg-btn" data-field="emphasis" data-val="marker" data-t="eMarker"></button>
            <button type="button" class="wc-seg-btn" data-field="emphasis" data-val="classic" data-t="eClassic"></button>
          </div>
        </div>

        <div class="wc-group">
          <span class="wc-label" data-t="fontLabel"></span>
          <div class="wc-seg">
            <button type="button" class="wc-seg-btn" data-field="font" data-val="mixed" data-t="fMixed"></button>
            <button type="button" class="wc-seg-btn" data-field="font" data-val="sans" data-t="fSans"></button>
            <button type="button" class="wc-seg-btn" data-field="font" data-val="serif" data-t="fSerif"></button>
          </div>
        </div>

        <div class="wc-group">
          <span class="wc-label" data-t="grainLabel"></span>
          <div class="wc-seg">
            <button type="button" class="wc-seg-btn" data-field="grain" data-val="off" data-t="gOff"></button>
            <button type="button" class="wc-seg-btn" data-field="grain" data-val="fine" data-t="gFine"></button>
            <button type="button" class="wc-seg-btn" data-field="grain" data-val="rich" data-t="gRich"></button>
            <button type="button" class="wc-seg-btn" data-field="grain" data-val="heavy" data-t="gHeavy"></button>
          </div>
        </div>

        <div class="wc-toggle-card">
          <label class="wc-toggle-row">
            <span>
              <span class="wc-label" data-t="dataLabel"></span>
              <span class="wc-palette-desc" data-t="dataHint"></span>
            </span>
            <input type="checkbox" data-data-toggle>
          </label>
          <div class="wc-legend" data-legend aria-hidden="true">
            <span class="wc-lg-pos">+24.8%</span>
            <span class="wc-lg-neg">-41.5%</span>
            <span class="wc-lg-num">62ms / ¥1,280</span>
            <span class="wc-lg-ver">v2.0.0</span>
          </div>
        </div>

        <div class="wc-actions">
          <button type="submit" class="wc-btn-primary" data-apply data-t="apply"></button>
          <button type="button" class="wc-btn-ghost" data-reset data-t="reset"></button>
        </div>
        <p class="wc-status" role="status" data-status></p>
      </form>

      <section class="wc-card wc-specimen">
        <div class="wc-specimen-bar">
          <div class="wc-specimen-meta-wrap">
            <span data-specimen-meta></span>
            <span class="wc-specimen-pill" data-specimen-pill></span>
          </div>
          <button type="button" class="wc-preview-flip" data-flip></button>
        </div>
        <div class="wc-chat" data-chat>
          <div class="wc-sp-bubble" data-t="userMsg"></div>
          <h1 class="wc-sp-h1" data-sp-part="h1" data-t="ansH1"></h1>
          <h2 class="wc-sp-h2" data-sp-part="h2" data-t="ansH2"></h2>
          <p class="wc-sp-p" data-sp-part="ink">
            <span data-t="ansP1"></span><span class="wc-d-ver" data-sp-part="data">v2.0.0</span><span data-t="ansP2"></span><span class="wc-d-num" data-sp-part="data">62ms</span><span data-t="ansP3"></span><span class="wc-d-neg" data-sp-part="data">-66.3%</span><span data-t="ansP4"></span><span class="wc-d-pos" data-sp-part="data">+98.7%</span><span data-t="ansP5"></span><span class="wc-d-num" data-sp-part="data">¥1,280</span><span data-t="ansP6"></span><strong class="wc-sp-strong" data-sp-part="strong" data-t="ansStrong"></strong><span data-t="ansP7"></span><code class="wc-sp-inline" data-sp-part="inline">CSS.highlights</code><span data-t="ansP8"></span><code class="wc-sp-inline" data-sp-part="inline">v2.0.0</code><span data-t="ansP9"></span><mark class="wc-sp-sel" data-sp-part="selection" data-t="ansSel"></mark><span data-t="ansP10"></span>
          </p>
          <h3 class="wc-sp-h3" data-sp-part="h3" data-t="ansH3"></h3>
          <ol class="wc-sp-list" data-sp-part="accent">
            <li><strong class="wc-sp-strong" data-sp-part="strong" data-t="li1Strong"></strong><span data-t="li1Text"></span></li>
            <li><strong class="wc-sp-strong" data-sp-part="strong" data-t="li2Strong"></strong><span data-t="li2Text"></span></li>
          </ol>
          <blockquote class="wc-sp-quote" data-sp-part="quote" data-t="quote"></blockquote>
          <table class="wc-sp-table">
            <thead>
              <tr><th data-t="thMod"></th><th data-t="thNow"></th><th data-t="thDelta"></th></tr>
            </thead>
            <tbody>
              <tr><td data-t="td1"></td><td><span class="wc-d-num" data-sp-part="data">62ms</span></td><td><span class="wc-d-neg" data-sp-part="data">-66.3%</span></td></tr>
              <tr><td data-t="td2"></td><td><span class="wc-d-num" data-sp-part="data">98.7%</span></td><td><span class="wc-d-pos" data-sp-part="data">+12.4%</span></td></tr>
            </tbody>
          </table>
          <div class="wc-sp-code">
            <div class="wc-sp-code-bar">typescript · theme-engine.mjs</div>
            <pre><code><span class="wc-sp-kw">export const</span> theme = <span class="wc-sp-fn">applyPaper</span>(<span class="wc-sp-str">'washi-clay'</span>, <span class="wc-sp-const">true</span>);</code></pre>
          </div>
          <div class="wc-sp-composer" data-sp-part="selection">
            <span class="wc-sp-composer-text"><span data-t="inputPrefix"></span><mark class="wc-sp-sel" data-t="inputSel"></mark><span data-t="inputSuffix"></span></span>
            <span class="wc-sp-send" aria-hidden="true">↑</span>
          </div>
        </div>
        <div class="wc-sp-native" data-native data-t="nativeNote" hidden></div>
      </section>
    </div>
  `;

  root.replaceChildren(panel);

  const form = panel.querySelector('form');
  const studioEl = panel.querySelector('[data-studio]');
  const dataToggle = panel.querySelector('[data-data-toggle]');
  const applyBtn = panel.querySelector('[data-apply]');
  const resetBtn = panel.querySelector('[data-reset]');
  const resetSchemeBtn = panel.querySelector('[data-reset-scheme]');
  const resetCanvasBtn = panel.querySelector('[data-reset-canvas]');
  const statusEl = panel.querySelector('[data-status]');
  const chatEl = panel.querySelector('[data-chat]');
  const nativeEl = panel.querySelector('[data-native]');
  const metaEl = panel.querySelector('[data-specimen-meta]');
  const specimenPillEl = panel.querySelector('[data-specimen-pill]');
  const flipBtn = panel.querySelector('[data-flip]');
  const legendEl = panel.querySelector('[data-legend]');

  const paperSwatchesEl = panel.querySelector('[data-paper-swatches]');
  const canvasPicker = panel.querySelector('[data-canvas-picker]');
  const canvasDot = panel.querySelector('[data-canvas-dot]');
  const canvasHexEl = panel.querySelector('[data-canvas-hex]');
  const sliderHue = panel.querySelector('[data-slider="canvasHue"]');
  const sliderSat = panel.querySelector('[data-slider="canvasSat"]');
  const sliderLight = panel.querySelector('[data-slider="canvasLight"]');
  const valHueEl = panel.querySelector('[data-val-hue]');
  const valSatEl = panel.querySelector('[data-val-sat]');
  const valLightEl = panel.querySelector('[data-val-light]');
  const contrastPillEl = panel.querySelector('[data-contrast-pill]');
  const countLightEl = panel.querySelector('[data-count-light]');
  const countDarkEl = panel.querySelector('[data-count-dark]');
  const advCountEl = panel.querySelector('[data-adv-count]');

  const exportBtn = panel.querySelector('[data-export-preset]');
  const toggleImportBtn = panel.querySelector('[data-toggle-import]');
  const presetDrawer = panel.querySelector('[data-preset-drawer]');
  const presetInput = panel.querySelector('[data-preset-input]');
  const applyImportBtn = panel.querySelector('[data-apply-import]');
  const presetMsgEl = panel.querySelector('[data-preset-msg]');

  let locale = api.locale;
  let hostScheme = api.colorScheme;
  let editSchemeOverride = null;
  let saved = clonePrefs(DEFAULT_PREFS);
  let draft = clonePrefs(DEFAULT_PREFS);
  let loading = true;
  let saving = false;
  let failure = null;
  let notifications = 0;
  let disposed = false;
  let renderedSwatchScheme = null;
  let renderedSwatchLang = null;

  const events = new AbortController();
  const isActive = () => !disposed && !api.signal.aborted;
  const isDirty = () => !prefsEqual(draft, saved);

  function activeEditScheme() {
    if (editSchemeOverride === 'light' || editSchemeOverride === 'dark') return editSchemeOverride;
    const resolved = resolveScheme(draft.mode, hostScheme);
    return resolved === 'dark' ? 'dark' : 'light';
  }

  function updateSchemeCustom(scheme, patch) {
    draft = {
      ...draft,
      custom: {
        ...draft.custom,
        [scheme]: {
          ...draft.custom[scheme],
          ...patch,
        },
      },
    };
  }

  function renderPaperSwatches(scheme, zh, activeHsl) {
    const langKey = zh ? 'zh' : 'en';
    const list = PAPER_SWATCHES[scheme] || PAPER_SWATCHES.light;
    if (renderedSwatchScheme !== scheme || renderedSwatchLang !== langKey) {
      renderedSwatchScheme = scheme;
      renderedSwatchLang = langKey;
      paperSwatchesEl.innerHTML = list
        .map((sw) => {
          const hex = hslToHex(sw.h, sw.s, sw.l);
          return `<button type="button" class="wc-paper-chip" data-paper-h="${sw.h}" data-paper-s="${sw.s}" data-paper-l="${sw.l}" title="${sw[langKey]} (${hex})">
            <i style="background:${hex}"></i>
            <span>${sw[langKey]}</span>
          </button>`;
        })
        .join('');
    }
    for (const btn of paperSwatchesEl.querySelectorAll('.wc-paper-chip')) {
      const match =
        Number(btn.dataset.paperH) === activeHsl.h &&
        Number(btn.dataset.paperS) === activeHsl.s &&
        Number(btn.dataset.paperL) === activeHsl.l;
      btn.setAttribute('aria-pressed', String(match));
    }
  }

  function applySpecimenTokens(resolved) {
    const tk = resolved.tokens;
    const map = {
      '--sp-canvas': tk.canvas,
      '--sp-surface': tk.surface,
      '--sp-bubble': tk.bubble,
      '--sp-code': tk.code,
      '--sp-code-bar': tk.codeBar,
      '--sp-quote': tk.quote,
      '--sp-quote-bar': tk.quoteBar,
      '--sp-thead': tk.tableHead,
      '--sp-stripe': tk.tableStripe,
      '--sp-ink': tk.ink,
      '--sp-secondary': tk.secondary,
      '--sp-muted': tk.muted,
      '--sp-border': tk.border,
      '--sp-border-soft': tk.borderSoft,
      '--sp-accent': tk.accent,
      '--sp-action': tk.action,
      '--sp-marker': tk.marker,
      '--sp-h1': tk.h1,
      '--sp-h2': tk.h2,
      '--sp-h3': tk.h3,
      '--sp-strong': tk.strongInk,
      '--sp-mark': tk.strongMark,
      '--sp-inline-bg': tk.inlineBg,
      '--sp-inline-border': tk.inlineBorder,
      '--sp-inline-ink': tk.inlineInk,
      '--sp-selection': tk.selection,
      '--sp-pos-ink': tk.dataPosInk,
      '--sp-pos-bg': tk.dataPosBg,
      '--sp-neg-ink': tk.dataNegInk,
      '--sp-neg-bg': tk.dataNegBg,
      '--sp-num-ink': tk.dataNumInk,
      '--sp-num-bg': tk.dataNumBg,
      '--sp-ver-ink': tk.dataVerInk,
      '--sp-ver-bg': tk.dataVerBg,
    };
    for (const [prop, value] of Object.entries(map)) {
      chatEl.style.setProperty(prop, value);
    }

    const hostLegendScheme = hostScheme === 'dark' ? 'dark' : 'light';
    const legendTokens = resolveThemeTokens(
      draft.palette,
      hostLegendScheme,
      draft.custom[hostLegendScheme],
    ).tokens;
    legendEl.style.setProperty('--lg-pos-ink', legendTokens.dataPosInk);
    legendEl.style.setProperty('--lg-pos-bg', legendTokens.dataPosBg);
    legendEl.style.setProperty('--lg-neg-ink', legendTokens.dataNegInk);
    legendEl.style.setProperty('--lg-neg-bg', legendTokens.dataNegBg);
    legendEl.style.setProperty('--lg-num-ink', legendTokens.dataNumInk);
    legendEl.style.setProperty('--lg-num-bg', legendTokens.dataNumBg);
    legendEl.style.setProperty('--lg-ver-ink', legendTokens.dataVerInk);
    legendEl.style.setProperty('--lg-ver-bg', legendTokens.dataVerBg);
  }

  function showPresetMessage(text, isError = false) {
    presetMsgEl.hidden = !text;
    presetMsgEl.textContent = text || '';
    presetMsgEl.toggleAttribute('data-error', isError);
  }

  function render() {
    const zh = /^zh(?:-|$)/i.test(locale);
    const t = zh ? COPY.zh : COPY.en;
    panel.lang = zh ? 'zh-CN' : 'en';

    for (const el of panel.querySelectorAll('[data-t]')) {
      const key = el.dataset.t;
      if (key in t && typeof t[key] === 'string') el.textContent = t[key];
    }
    presetInput.placeholder = t.importPlaceholder;

    for (const btn of panel.querySelectorAll('[data-field]')) {
      const field = btn.dataset.field;
      const val = btn.dataset.val;
      btn.setAttribute('aria-pressed', String(draft[field] === val));
      btn.disabled = loading;
    }

    dataToggle.checked = draft.dataColoring;
    dataToggle.disabled = loading;
    resetBtn.disabled = loading || saving;
    applyBtn.setAttribute('aria-disabled', String(loading || saving || (!isDirty() && !failure)));

    statusEl.toggleAttribute('data-error', Boolean(failure));
    statusEl.textContent = saving
      ? t.saving
      : loading
        ? t.loading
        : failure
          ? t[failure]
          : isDirty()
            ? t.pending
            : t.saved;

    const isNative = draft.mode === 'native';
    studioEl.hidden = isNative;
    chatEl.hidden = isNative;
    nativeEl.hidden = !isNative;
    flipBtn.hidden = isNative;

    const displayScheme = activeEditScheme();
    const schemeCustom = draft.custom[displayScheme];
    const resolved = resolveThemeTokens(draft.palette, displayScheme, schemeCustom);
    const lightCount = countSchemeCustom(draft.custom.light);
    const darkCount = countSchemeCustom(draft.custom.dark);
    const currentCount = displayScheme === 'dark' ? darkCount : lightCount;

    const paletteTitle =
      draft.palette === 'atelier-folio'
        ? t.pFolio
        : draft.palette === 'ink-celadon'
          ? t.pCeladon
          : t.pWashi;

    metaEl.textContent = isNative
      ? `${t.specimenTitle} · ${t.mNative}`
      : `${paletteTitle} · ${displayScheme === 'dark' ? t.schemeDark : t.schemeLight}`;

    specimenPillEl.hidden = isNative;
    specimenPillEl.textContent = currentCount > 0 ? t.customBadge(currentCount) : t.presetBadge;
    specimenPillEl.toggleAttribute('data-custom', currentCount > 0);
    flipBtn.textContent = displayScheme === 'dark' ? t.flipLight : t.flipDark;

    if (isNative) return;

    // Scheme editor tabs
    for (const tab of panel.querySelectorAll('[data-edit-scheme]')) {
      const s = tab.dataset.editScheme;
      tab.setAttribute('aria-selected', String(s === displayScheme));
      tab.disabled = loading;
    }
    countLightEl.hidden = lightCount === 0;
    countLightEl.textContent = String(lightCount);
    countDarkEl.hidden = darkCount === 0;
    countDarkEl.textContent = String(darkCount);
    resetSchemeBtn.hidden = currentCount === 0;
    resetSchemeBtn.disabled = loading;

    // Paper canvas HSL sliders + gradient tracks
    const { h, s, l } = resolved.canvasHsl;
    const bounds = LIGHT_RANGE[displayScheme];
    sliderLight.min = String(bounds.min);
    sliderLight.max = String(bounds.max);
    if (doc.activeElement !== sliderHue) sliderHue.value = String(h);
    if (doc.activeElement !== sliderSat) sliderSat.value = String(s);
    if (doc.activeElement !== sliderLight) sliderLight.value = String(l);
    sliderHue.disabled = loading;
    sliderSat.disabled = loading;
    sliderLight.disabled = loading;

    valHueEl.textContent = `${h}°`;
    valSatEl.textContent = `${s}%`;
    valLightEl.textContent = `${l}%`;

    const satStart = hslToHex(h, 0, l);
    const satEnd = hslToHex(h, 100, l);
    sliderSat.style.background = `linear-gradient(90deg, ${satStart}, ${satEnd})`;

    const lightStart = hslToHex(h, s, bounds.min);
    const lightEnd = hslToHex(h, s, bounds.max);
    sliderLight.style.background = `linear-gradient(90deg, ${lightStart}, ${lightEnd})`;

    const canvasHex = resolved.tokens.canvas;
    if (doc.activeElement !== canvasPicker) canvasPicker.value = canvasHex;
    canvasPicker.disabled = loading;
    canvasDot.style.background = canvasHex;
    canvasHexEl.textContent = canvasHex.toUpperCase();
    resetCanvasBtn.hidden = !resolved.hasCanvasTune;
    resetCanvasBtn.disabled = loading;

    renderPaperSwatches(displayScheme, zh, resolved.canvasHsl);

    // WCAG contrast readout
    const ratio = contrastRatio(resolved.tokens.ink, canvasHex);
    const ratioStr = `${ratio.toFixed(1)}:1`;
    if (ratio >= 7) {
      contrastPillEl.textContent = `${ratioStr} · ${t.contrastAAA}`;
      contrastPillEl.dataset.level = 'aaa';
    } else if (ratio >= 4.5) {
      contrastPillEl.textContent = `${ratioStr} · ${t.contrastAA}`;
      contrastPillEl.dataset.level = 'aa';
    } else {
      contrastPillEl.textContent = `${ratioStr} · ${t.contrastLow}`;
      contrastPillEl.dataset.level = 'low';
    }

    // Color swatches (Core + Advanced)
    let advCount = 0;
    for (const item of ALL_COLOR_ITEMS) {
      const isCustom = schemeCustom[item.key] !== null;
      if (isCustom && ADV_KEYS.includes(item.key)) advCount++;
      const hex = normalizeHex(resolved.tokens[item.tokenKey]) || '#888888';
      const tile = panel.querySelector(`[data-color-tile="${item.key}"]`);
      const input = panel.querySelector(`[data-color-key="${item.key}"]`);
      const dot = panel.querySelector(`[data-color-dot="${item.key}"]`);
      const hexLabel = panel.querySelector(`[data-color-hex="${item.key}"]`);
      const resetOne = panel.querySelector(`[data-color-reset="${item.key}"]`);

      if (tile) tile.toggleAttribute('data-customized', isCustom);
      if (input) {
        if (doc.activeElement !== input) input.value = hex;
        input.disabled = loading;
      }
      if (dot) dot.style.background = hex;
      if (hexLabel) hexLabel.textContent = hex.toUpperCase();
      if (resetOne) {
        resetOne.hidden = !isCustom;
        resetOne.title = t.resetOneTitle;
        resetOne.disabled = loading;
      }
    }
    advCountEl.hidden = advCount === 0;
    advCountEl.textContent = String(advCount);

    // Apply live preview tokens & dataset attributes
    chatEl.dataset.wcPalette = draft.palette;
    chatEl.dataset.wcScheme = displayScheme;
    chatEl.dataset.wcEm = draft.emphasis;
    chatEl.dataset.wcFont = draft.font;
    chatEl.dataset.wcGrain = draft.grain;
    chatEl.dataset.wcData = draft.dataColoring ? 'on' : 'off';
    applySpecimenTokens(resolved);
  }

  function adopt(values) {
    if (!isActive()) return;
    const clean = !isDirty();
    saved = readPrefs(values);
    if (clean) draft = clonePrefs(saved);
    loading = false;
    failure = null;
    render();
  }

  // Palette / Mode / Emphasis / Font / Grain segmented buttons & studio buttons
  form.addEventListener(
    'click',
    (event) => {
      if (loading) return;

      const fieldBtn = event.target.closest('[data-field]');
      if (fieldBtn) {
        const field = fieldBtn.dataset.field;
        const val = fieldBtn.dataset.val;
        draft = { ...draft, [field]: val };
        if (field === 'mode' && (val === 'light' || val === 'dark')) {
          editSchemeOverride = val;
        } else if (field === 'mode' && val === 'follow') {
          editSchemeOverride = null;
        }
        render();
        return;
      }

      const schemeTab = event.target.closest('[data-edit-scheme]');
      if (schemeTab) {
        editSchemeOverride = schemeTab.dataset.editScheme;
        render();
        return;
      }

      const paperChip = event.target.closest('.wc-paper-chip');
      if (paperChip) {
        const scheme = activeEditScheme();
        updateSchemeCustom(scheme, {
          canvasHue: Number(paperChip.dataset.paperH),
          canvasSat: Number(paperChip.dataset.paperS),
          canvasLight: Number(paperChip.dataset.paperL),
        });
        render();
        return;
      }

      const resetOneBtn = event.target.closest('[data-color-reset]');
      if (resetOneBtn) {
        const key = resetOneBtn.dataset.colorReset;
        updateSchemeCustom(activeEditScheme(), { [key]: null });
        render();
        return;
      }
    },
    { signal: events.signal },
  );

  // Canvas HSL sliders
  for (const slider of [sliderHue, sliderSat, sliderLight]) {
    slider.addEventListener(
      'input',
      () => {
        if (loading) return;
        const scheme = activeEditScheme();
        const currentResolved = resolveThemeTokens(draft.palette, scheme, draft.custom[scheme]);
        const curHsl = currentResolved.canvasHsl;
        const nextPatch = {
          canvasHue: curHsl.h,
          canvasSat: curHsl.s,
          canvasLight: curHsl.l,
          [slider.dataset.slider]: Number(slider.value),
        };
        updateSchemeCustom(scheme, nextPatch);
        render();
      },
      { signal: events.signal },
    );
  }

  // Canvas direct color picker (maps into safe paper lightness range)
  canvasPicker.addEventListener(
    'input',
    () => {
      if (loading) return;
      const scheme = activeEditScheme();
      const hsl = hexToHsl(canvasPicker.value);
      const bounds = LIGHT_RANGE[scheme];
      updateSchemeCustom(scheme, {
        canvasHue: hsl.h,
        canvasSat: hsl.s,
        canvasLight: clamp(hsl.l, bounds.min, bounds.max),
      });
      render();
    },
    { signal: events.signal },
  );

  // Individual element color pickers
  form.addEventListener(
    'input',
    (event) => {
      const picker = event.target.closest('[data-color-key]');
      if (!picker || loading) return;
      const key = picker.dataset.colorKey;
      const hex = normalizeHex(picker.value);
      if (!hex) return;
      updateSchemeCustom(activeEditScheme(), { [key]: hex });
      render();
    },
    { signal: events.signal },
  );

  // Hover highlight hint between swatch tile and specimen preview
  form.addEventListener(
    'pointerover',
    (event) => {
      const tile = event.target.closest('[data-focus-target]');
      chatEl.dataset.wcFocus = tile ? tile.dataset.focusTarget : '';
    },
    { signal: events.signal },
  );
  form.addEventListener(
    'pointerleave',
    () => {
      chatEl.dataset.wcFocus = '';
    },
    { signal: events.signal },
  );

  resetCanvasBtn.addEventListener(
    'click',
    () => {
      if (loading) return;
      updateSchemeCustom(activeEditScheme(), {
        canvasHue: null,
        canvasSat: null,
        canvasLight: null,
      });
      render();
    },
    { signal: events.signal },
  );

  resetSchemeBtn.addEventListener(
    'click',
    () => {
      if (loading) return;
      updateSchemeCustom(activeEditScheme(), { ...EMPTY_SCHEME_CUSTOM });
      render();
    },
    { signal: events.signal },
  );

  // Preset export & import
  exportBtn.addEventListener(
    'click',
    async () => {
      const zh = /^zh(?:-|$)/i.test(locale);
      const t = zh ? COPY.zh : COPY.en;
      const json = exportPresetJson(draft);
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(json);
          showPresetMessage(t.exportedOk, false);
          return;
        }
      } catch {
        // Fallback to showing drawer with JSON selected.
      }
      presetDrawer.hidden = false;
      presetInput.value = json;
      presetInput.focus();
      presetInput.select();
      showPresetMessage(t.exportFallback, false);
    },
    { signal: events.signal },
  );

  toggleImportBtn.addEventListener(
    'click',
    () => {
      presetDrawer.hidden = !presetDrawer.hidden;
      if (!presetDrawer.hidden) {
        presetInput.focus();
      }
      showPresetMessage('');
    },
    { signal: events.signal },
  );

  applyImportBtn.addEventListener(
    'click',
    () => {
      const zh = /^zh(?:-|$)/i.test(locale);
      const t = zh ? COPY.zh : COPY.en;
      const imported = importPresetJson(presetInput.value);
      if (!imported) {
        showPresetMessage(t.importErr, true);
        return;
      }
      draft = clonePrefs(imported);
      if (draft.mode === 'light' || draft.mode === 'dark') editSchemeOverride = draft.mode;
      showPresetMessage(t.importOk, false);
      render();
    },
    { signal: events.signal },
  );

  dataToggle.addEventListener(
    'change',
    () => {
      draft = { ...draft, dataColoring: dataToggle.checked };
      render();
    },
    { signal: events.signal },
  );

  resetBtn.addEventListener(
    'click',
    () => {
      draft = clonePrefs(DEFAULT_PREFS);
      editSchemeOverride = null;
      showPresetMessage('');
      render();
    },
    { signal: events.signal },
  );

  flipBtn.addEventListener(
    'click',
    () => {
      editSchemeOverride = activeEditScheme() === 'dark' ? 'light' : 'dark';
      render();
    },
    { signal: events.signal },
  );

  form.addEventListener(
    'submit',
    async (event) => {
      event.preventDefault();
      if (!isActive() || loading || saving || (!isDirty() && !failure)) return;
      const version = notifications;
      saving = true;
      failure = null;
      render();
      try {
        const result = await api.storage.set(serializePrefsForStorage(draft));
        if (version === notifications) adopt(result);
      } catch {
        if (isActive()) failure = 'saveError';
      } finally {
        saving = false;
        if (isActive()) render();
      }
    },
    { signal: events.signal },
  );

  const stops = [
    api.onLocaleChange((next) => {
      locale = next;
      render();
    }),
    api.onColorSchemeChange((next) => {
      hostScheme = next;
      render();
    }),
    api.storage.onChange((values) => {
      notifications++;
      adopt(values);
    }),
  ];

  render();

  void api.storage
    .get()
    .then((values) => {
      if (notifications === 0) adopt(values);
    })
    .catch(() => {
      if (!isActive() || notifications !== 0) return;
      loading = false;
      failure = 'readError';
      render();
    });

  function dispose() {
    if (disposed) return;
    disposed = true;
    api.signal.removeEventListener('abort', dispose);
    events.abort();
    for (const stop of stops) stop();
    panel.remove();
  }

  api.signal.addEventListener('abort', dispose, { once: true });
  return dispose;
}
