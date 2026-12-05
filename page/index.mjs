import { DEFAULT_PREFS, prefsEqual, readPrefs, resolveScheme } from '../shared/config.mjs';

const COPY = {
  zh: {
    kicker: '01 / 纸韵外观套装',
    title: '素笺陶墨',
    intro: '手作纸质感与矿物颜料语义排版：支持 Codex Desktop 与 CH Web 双端统一，可随时切换三套东方纸韵色板与数据自动着色。',
    paletteLabel: '纸韵色板',
    paletteHint: '均含浅色纸面与深色墨纸',
    flagship: '主打',
    pWashi: '素笺陶墨',
    pWashiDesc: '象牙棉纸 × 窑变黑陶 · 书房出版物气质',
    pFolio: '拾光手账',
    pFolioDesc: '乳白道林纸 × 暮色皮面 · 手账批注最鲜明',
    pCeladon: '砚纸青釉',
    pCeladonDesc: '玉版宣纸 × 宋瓷青釉 × 朱砂印 · 冷暖护眼',
    modeLabel: '明暗模式',
    mFollow: '跟随宿主',
    mLight: '浅色纸面',
    mDark: '深色墨纸',
    mNative: '原生',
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
    reset: '恢复默认',
    loading: '正在读取偏好…',
    saving: '正在保存…',
    pending: '当前为实时预览，点击保存同步到 Desktop 与 Web。',
    saved: '已保存并同步双端',
    readError: '未能读取旧配置，将按默认参数预览。',
    saveError: '保存失败，请重试。',
    specimenTitle: '实时阅读标本',
    flipLight: '切看浅色',
    flipDark: '切看深色',
    schemeLight: '浅色纸面',
    schemeDark: '深色墨纸',
    userMsg: '总结本次优化的重点结论与指标变化。',
    ansHeading: '性能与阅读层次验收',
    ansP1: '版本 ',
    ansP2: ' 首屏耗时降至 ',
    ansP3: '（',
    ansP4: '），命中率升至 ',
    ansP5: '，预计月省 ',
    ansP6: '；关键结论会按你选定的',
    ansStrong: '重点加粗样式',
    ansP7: '自动醒目呈现，如 ',
    ansP8: '。',
    quote: '纸面克制、层次分明，让长输出像精装手账一样易扫读。',
    thMod: '评估项',
    thNow: '当前值',
    thDelta: '变化',
    td1: '首屏渲染',
    td2: '缓存命中',
    inputHint: '继续提问…',
    nativeNote: '已选择「原生」：将完整撤销素笺陶墨的全部样式与数据高亮，恢复宿主默认外观。',
  },
  en: {
    kicker: '01 / TACTILE PAPER SUITE',
    title: 'Washi & Clay',
    intro: 'Tactile paper surfaces and mineral semantic typography across Codex Desktop and CH Web, with three switchable paper palettes and zero-DOM-mutation metric coloring.',
    paletteLabel: 'Paper palette',
    paletteHint: 'Light & dark pairs included',
    flagship: 'FLAGSHIP',
    pWashi: 'Washi & Clay',
    pWashiDesc: 'Ivory cotton paper & kiln charcoal · editorial calm',
    pFolio: 'Atelier Folio',
    pFolioDesc: 'Cream folio paper & warm amber notebook accents',
    pCeladon: 'Ink & Celadon',
    pCeladonDesc: 'Xuan paper, Song celadon glaze & vermilion seal',
    modeLabel: 'Appearance',
    mFollow: 'Follow host',
    mLight: 'Light paper',
    mDark: 'Dark ink',
    mNative: 'Native',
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
    reset: 'Reset',
    loading: 'Loading preferences…',
    saving: 'Saving…',
    pending: 'Live preview only. Save to sync Desktop and Web.',
    saved: 'Saved & synced to Desktop and Web',
    readError: 'Could not read saved preferences; showing defaults.',
    saveError: 'Could not save preferences. Please try again.',
    specimenTitle: 'Live reading specimen',
    flipLight: 'Preview Light',
    flipDark: 'Preview Dark',
    schemeLight: 'Light paper',
    schemeDark: 'Dark ink',
    userMsg: 'Summarize key takeaways and metric changes.',
    ansHeading: 'Render & Reading Audit',
    ansP1: 'Release ',
    ansP2: ' cuts paint time to ',
    ansP3: ' (',
    ansP4: '), lifting hit rate to ',
    ansP5: ' and saving ',
    ansP6: '/mo. Core points follow your chosen ',
    ansStrong: 'bold emphasis style',
    ansP7: ', paired with inline tags like ',
    ansP8: '.',
    quote: 'Calm paper surfaces with mineral semantics turn long outputs into readable editorial pages.',
    thMod: 'Metric',
    thNow: 'Current',
    thDelta: 'Delta',
    td1: 'First paint',
    td2: 'Cache hit',
    inputHint: 'Ask a follow-up…',
    nativeNote: 'Native mode removes all Washi & Clay styles and metric highlights, restoring the host default look.',
  },
};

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
          <div class="wc-legend" aria-hidden="true">
            <span class="wc-lg-pos">+24.8%</span>
            <span class="wc-lg-neg">-41.5%</span>
            <span class="wc-lg-num">62ms / ¥1,280</span>
            <span class="wc-lg-ver">v1.0.0</span>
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
          <span data-specimen-meta></span>
          <button type="button" class="wc-preview-flip" data-flip></button>
        </div>
        <div class="wc-chat" data-chat>
          <div class="wc-sp-bubble" data-t="userMsg"></div>
          <h2 class="wc-sp-h2" data-t="ansHeading"></h2>
          <p class="wc-sp-p">
            <span data-t="ansP1"></span><span class="wc-d-ver">v1.0.0</span><span data-t="ansP2"></span><span class="wc-d-num">62ms</span><span data-t="ansP3"></span><span class="wc-d-neg">-66.3%</span><span data-t="ansP4"></span><span class="wc-d-pos">+98.7%</span><span data-t="ansP5"></span><span class="wc-d-num">¥1,280</span><span data-t="ansP6"></span><strong class="wc-sp-strong" data-t="ansStrong"></strong><span data-t="ansP7"></span><code class="wc-sp-inline">CSS.highlights</code><span data-t="ansP8"></span>
          </p>
          <blockquote class="wc-sp-quote" data-t="quote"></blockquote>
          <table class="wc-sp-table">
            <thead>
              <tr><th data-t="thMod"></th><th data-t="thNow"></th><th data-t="thDelta"></th></tr>
            </thead>
            <tbody>
              <tr><td data-t="td1"></td><td><span class="wc-d-num">62ms</span></td><td><span class="wc-d-neg">-66.3%</span></td></tr>
              <tr><td data-t="td2"></td><td><span class="wc-d-num">98.7%</span></td><td><span class="wc-d-pos">+12.4%</span></td></tr>
            </tbody>
          </table>
          <div class="wc-sp-code">
            <div class="wc-sp-code-bar">typescript · theme-engine.mjs</div>
            <pre><code><span class="wc-sp-kw">export const</span> theme = <span class="wc-sp-fn">applyPaper</span>(<span class="wc-sp-str">'washi-clay'</span>, <span class="wc-sp-const">true</span>);</code></pre>
          </div>
          <div class="wc-sp-composer">
            <span data-t="inputHint"></span>
            <span class="wc-sp-send" aria-hidden="true">↑</span>
          </div>
        </div>
        <div class="wc-sp-native" data-native data-t="nativeNote" hidden></div>
      </section>
    </div>
  `;

  root.replaceChildren(panel);

  const form = panel.querySelector('form');
  const dataToggle = panel.querySelector('[data-data-toggle]');
  const applyBtn = panel.querySelector('[data-apply]');
  const resetBtn = panel.querySelector('[data-reset]');
  const statusEl = panel.querySelector('[data-status]');
  const chatEl = panel.querySelector('[data-chat]');
  const nativeEl = panel.querySelector('[data-native]');
  const metaEl = panel.querySelector('[data-specimen-meta]');
  const flipBtn = panel.querySelector('[data-flip]');

  let locale = api.locale;
  let hostScheme = api.colorScheme;
  let previewSchemeOverride = null;
  let saved = { ...DEFAULT_PREFS };
  let draft = { ...DEFAULT_PREFS };
  let loading = true;
  let saving = false;
  let failure = null;
  let notifications = 0;
  let disposed = false;

  const events = new AbortController();
  const isActive = () => !disposed && !api.signal.aborted;
  const isDirty = () => !prefsEqual(draft, saved);

  function render() {
    const zh = /^zh(?:-|$)/i.test(locale);
    const t = zh ? COPY.zh : COPY.en;
    panel.lang = zh ? 'zh-CN' : 'en';

    for (const el of panel.querySelectorAll('[data-t]')) {
      const key = el.dataset.t;
      if (key in t) el.textContent = t[key];
    }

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

    const resolved = resolveScheme(draft.mode, hostScheme);
    const isNative = resolved === null;
    chatEl.hidden = isNative;
    nativeEl.hidden = !isNative;
    flipBtn.hidden = isNative || draft.mode !== 'follow';

    const displayScheme = isNative ? 'light' : (draft.mode === 'follow' && previewSchemeOverride) || resolved;
    const paletteTitle =
      draft.palette === 'atelier-folio'
        ? t.pFolio
        : draft.palette === 'ink-celadon'
          ? t.pCeladon
          : t.pWashi;

    metaEl.textContent = isNative
      ? `${t.specimenTitle} · ${t.mNative}`
      : `${paletteTitle} · ${displayScheme === 'dark' ? t.schemeDark : t.schemeLight}`;
    flipBtn.textContent = displayScheme === 'dark' ? t.flipLight : t.flipDark;

    if (!isNative) {
      chatEl.dataset.wcPalette = draft.palette;
      chatEl.dataset.wcScheme = displayScheme;
      chatEl.dataset.wcEm = draft.emphasis;
      chatEl.dataset.wcFont = draft.font;
      chatEl.dataset.wcGrain = draft.grain;
      chatEl.dataset.wcData = draft.dataColoring ? 'on' : 'off';
    }
  }

  function adopt(values) {
    if (!isActive()) return;
    const clean = !isDirty();
    saved = readPrefs(values);
    if (clean) draft = { ...saved };
    loading = false;
    failure = null;
    render();
  }

  form.addEventListener(
    'click',
    (event) => {
      const btn = event.target.closest('[data-field]');
      if (!btn || loading) return;
      const field = btn.dataset.field;
      const val = btn.dataset.val;
      draft = { ...draft, [field]: val };
      if (field === 'mode' && val !== 'follow') previewSchemeOverride = null;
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
      draft = { ...DEFAULT_PREFS };
      previewSchemeOverride = null;
      render();
    },
    { signal: events.signal },
  );

  flipBtn.addEventListener(
    'click',
    () => {
      const current = previewSchemeOverride || resolveScheme(draft.mode, hostScheme) || 'light';
      previewSchemeOverride = current === 'dark' ? 'light' : 'dark';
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
        const result = await api.storage.set({ ...draft });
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
