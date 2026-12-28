/* ==========================================================================
   Washi & Clay (素笺陶墨) — Shared Color Derivation & Dynamic Override Engine
   Pure deterministic math (zero dependencies) shared by Settings Page & Web.
   ========================================================================== */

export const LIGHT_RANGE = Object.freeze({
  light: Object.freeze({ min: 84, max: 99 }),
  dark: Object.freeze({ min: 6, max: 24 }),
});

export const HEX_COLOR_RE = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;

export const PAPER_SWATCHES = Object.freeze({
  light: Object.freeze([
    { id: 'ivory', zh: '象牙棉纸', en: 'Ivory', h: 42, s: 45, l: 95 },
    { id: 'tea', zh: '暖茶宣', en: 'Warm Tea', h: 34, s: 48, l: 92 },
    { id: 'bamboo', zh: '淡青竹', en: 'Bamboo', h: 148, s: 24, l: 94 },
    { id: 'mist', zh: '晴雾灰', en: 'Mist Gray', h: 210, s: 18, l: 95 },
    { id: 'sakura', zh: '樱笺粉', en: 'Blossom', h: 14, s: 42, l: 95 },
    { id: 'parchment', zh: '古羊皮', en: 'Parchment', h: 38, s: 52, l: 89 },
  ]),
  dark: Object.freeze([
    { id: 'kiln', zh: '窑变黑陶', en: 'Kiln Clay', h: 36, s: 10, l: 10 },
    { id: 'slate', zh: '歙砚墨青', en: 'Ink Slate', h: 180, s: 7, l: 10 },
    { id: 'pine', zh: '深松烟', en: 'Pine Soot', h: 156, s: 16, l: 10 },
    { id: 'umber', zh: '暮色咖', en: 'Dusk Umber', h: 28, s: 18, l: 12 },
    { id: 'indigo', zh: '午夜靛', en: 'Midnight', h: 222, s: 22, l: 11 },
    { id: 'plum', zh: '暗绛炭', en: 'Plum Char', h: 340, s: 16, l: 11 },
  ]),
});

export const BASE_PALETTES = Object.freeze({
  'washi-clay': Object.freeze({
    light: Object.freeze({
      canvas: '#f7f3ea',
      sidebar: '#efeae0',
      surface: '#fcfaf5',
      raised: '#f1ece1',
      bubble: '#ebe4d6',
      field: '#fcfaf5',
      code: '#f3efe6',
      codeBar: '#eae4d8',
      quote: '#f2ece0',
      tableHead: '#ede7da',
      tableStripe: 'rgb(120 96 68 / 3.5%)',
      ink: '#221e1a',
      secondary: '#5a5248',
      muted: '#7d7468',
      inverse: '#fcfaf5',
      borderSoft: 'rgb(88 70 48 / 9%)',
      border: 'rgb(88 70 48 / 16%)',
      borderBold: 'rgb(88 70 48 / 28%)',
      hover: 'rgb(72 56 38 / 5.5%)',
      selected: 'rgb(196 91 56 / 11%)',
      accent: '#c45b38',
      accentInk: '#9f4122',
      accentSoft: '#f5dfd5',
      accentGlow: 'rgb(196 91 56 / 16%)',
      action: '#b64e2c',
      actionHover: '#963d20',
      h1: '#2b211a',
      h2: '#8f3c22',
      h3: '#2e5d5b',
      strongInk: '#9c3d20',
      strongMark: 'rgb(228 168 106 / 28%)',
      em: '#6e5339',
      inlineBg: '#eee7da',
      inlineBorder: 'rgb(156 61 32 / 18%)',
      inlineInk: '#8f3b22',
      link: '#295c82',
      marker: '#c45b38',
      quoteBar: '#c45b38',
      selection: 'rgb(196 91 56 / 18%)',
      selectionHex: '#c45b38',
      dataPosInk: '#1e6b48',
      dataPosBg: 'rgb(30 107 72 / 11%)',
      dataNegInk: '#b5382e',
      dataNegBg: 'rgb(181 56 46 / 11%)',
      dataNumInk: '#255a7d',
      dataNumBg: 'rgb(37 90 125 / 10%)',
      dataVerInk: '#7a4b88',
      dataVerBg: 'rgb(122 75 136 / 11%)',
    }),
    dark: Object.freeze({
      canvas: '#1b1916',
      sidebar: '#141210',
      surface: '#24211d',
      raised: '#2d2924',
      bubble: '#2a2520',
      field: '#24211d',
      code: '#151310',
      codeBar: '#211e1a',
      quote: '#221f1b',
      tableHead: '#24201c',
      tableStripe: 'rgb(255 238 214 / 2.5%)',
      ink: '#efeae0',
      secondary: '#c1b8aa',
      muted: '#938a7d',
      inverse: '#191613',
      borderSoft: 'rgb(245 232 212 / 8%)',
      border: 'rgb(245 232 212 / 14%)',
      borderBold: 'rgb(245 232 212 / 24%)',
      hover: 'rgb(245 236 222 / 6%)',
      selected: 'rgb(222 126 91 / 14%)',
      accent: '#de7e5b',
      accentInk: '#eb9879',
      accentSoft: '#412a21',
      accentGlow: 'rgb(222 126 91 / 20%)',
      action: '#c4623e',
      actionHover: '#d87450',
      h1: '#f5efe4',
      h2: '#e79678',
      h3: '#83beb7',
      strongInk: '#eba182',
      strongMark: 'rgb(222 146 91 / 24%)',
      em: '#d4bf9f',
      inlineBg: '#2a241f',
      inlineBorder: 'rgb(222 126 91 / 24%)',
      inlineInk: '#eeaa8e',
      link: '#8bb8de',
      marker: '#de7e5b',
      quoteBar: '#de7e5b',
      selection: 'rgb(222 126 91 / 26%)',
      selectionHex: '#de7e5b',
      dataPosInk: '#7cd1a4',
      dataPosBg: 'rgb(124 209 164 / 13%)',
      dataNegInk: '#f08e84',
      dataNegBg: 'rgb(240 142 132 / 14%)',
      dataNumInk: '#89bfe6',
      dataNumBg: 'rgb(137 191 230 / 13%)',
      dataVerInk: '#cba6e6',
      dataVerBg: 'rgb(203 166 230 / 13%)',
    }),
  }),
  'atelier-folio': Object.freeze({
    light: Object.freeze({
      canvas: '#faf7f0',
      sidebar: '#f2ece0',
      surface: '#ffffff',
      raised: '#f4eee1',
      bubble: '#efe7d5',
      field: '#ffffff',
      code: '#f6f2e9',
      codeBar: '#ede6d7',
      quote: '#fcf6e6',
      tableHead: '#f1e9d8',
      tableStripe: 'rgb(168 128 66 / 4.5%)',
      ink: '#1f1b16',
      secondary: '#574e42',
      muted: '#7c7162',
      inverse: '#ffffff',
      borderSoft: 'rgb(110 86 50 / 10%)',
      border: 'rgb(110 86 50 / 18%)',
      borderBold: 'rgb(110 86 50 / 30%)',
      hover: 'rgb(104 78 40 / 6%)',
      selected: 'rgb(208 104 52 / 12%)',
      accent: '#d46534',
      accentInk: '#b04b20',
      accentSoft: '#fae2d2',
      accentGlow: 'rgb(212 101 52 / 18%)',
      action: '#c65827',
      actionHover: '#a5441a',
      h1: '#1f1b16',
      h2: '#b54c22',
      h3: '#8c6218',
      strongInk: '#a8421b',
      strongMark: 'rgb(246 196 92 / 36%)',
      em: '#75532c',
      inlineBg: '#f4ebd8',
      inlineBorder: 'rgb(184 96 36 / 24%)',
      inlineInk: '#a6461d',
      link: '#1f638d',
      marker: '#d46534',
      quoteBar: '#d9902b',
      selection: 'rgb(212 101 52 / 19%)',
      selectionHex: '#d46534',
      dataPosInk: '#166e46',
      dataPosBg: 'rgb(26 130 82 / 14%)',
      dataNegInk: '#bd312c',
      dataNegBg: 'rgb(198 54 48 / 13%)',
      dataNumInk: '#1d5d8c',
      dataNumBg: 'rgb(34 106 160 / 12%)',
      dataVerInk: '#7d4596',
      dataVerBg: 'rgb(134 74 162 / 13%)',
    }),
    dark: Object.freeze({
      canvas: '#1e1b17',
      sidebar: '#161411',
      surface: '#28241e',
      raised: '#332d25',
      bubble: '#302a21',
      field: '#28241e',
      code: '#171411',
      codeBar: '#25201a',
      quote: '#272219',
      tableHead: '#2a251e',
      tableStripe: 'rgb(255 228 182 / 3%)',
      ink: '#f3ede2',
      secondary: '#c7bca9',
      muted: '#9b8f7c',
      inverse: '#1c1814',
      borderSoft: 'rgb(248 228 196 / 9%)',
      border: 'rgb(248 228 196 / 16%)',
      borderBold: 'rgb(248 228 196 / 26%)',
      hover: 'rgb(252 238 216 / 6.5%)',
      selected: 'rgb(235 142 82 / 16%)',
      accent: '#e88952',
      accentInk: '#f2a474',
      accentSoft: '#472e1e',
      accentGlow: 'rgb(232 137 82 / 22%)',
      action: '#d2723c',
      actionHover: '#e4844e',
      h1: '#f7f1e5',
      h2: '#f0a170',
      h3: '#e8c174',
      strongInk: '#f3ae7e',
      strongMark: 'rgb(238 178 78 / 26%)',
      em: '#dec69f',
      inlineBg: '#2f281f',
      inlineBorder: 'rgb(232 137 82 / 28%)',
      inlineInk: '#f5b384',
      link: '#87c0eb',
      marker: '#e88952',
      quoteBar: '#e6b458',
      selection: 'rgb(232 137 82 / 28%)',
      selectionHex: '#e88952',
      dataPosInk: '#78dbab',
      dataPosBg: 'rgb(120 219 171 / 16%)',
      dataNegInk: '#f79288',
      dataNegBg: 'rgb(247 146 136 / 16%)',
      dataNumInk: '#8bc6f2',
      dataNumBg: 'rgb(139 198 242 / 15%)',
      dataVerInk: '#d5aff2',
      dataVerBg: 'rgb(213 175 242 / 15%)',
    }),
  }),
  'ink-celadon': Object.freeze({
    light: Object.freeze({
      canvas: '#f5f5ef',
      sidebar: '#ecece4',
      surface: '#fbfbf8',
      raised: '#ecece3',
      bubble: '#e6ebe6',
      field: '#fbfbf8',
      code: '#eff1ec',
      codeBar: '#e5e8e1',
      quote: '#edf1ed',
      tableHead: '#e6eae5',
      tableStripe: 'rgb(42 84 78 / 3.5%)',
      ink: '#1a201f',
      secondary: '#495452',
      muted: '#6c7774',
      inverse: '#fbfbf8',
      borderSoft: 'rgb(38 66 62 / 9%)',
      border: 'rgb(38 66 62 / 16%)',
      borderBold: 'rgb(38 66 62 / 26%)',
      hover: 'rgb(32 62 58 / 5.5%)',
      selected: 'rgb(44 114 108 / 11%)',
      accent: '#2d736c',
      accentInk: '#1e5751',
      accentSoft: '#d9ebe8',
      accentGlow: 'rgb(45 115 108 / 16%)',
      action: '#276861',
      actionHover: '#1d524c',
      h1: '#182322',
      h2: '#24615b',
      h3: '#9e452e',
      strongInk: '#b3492e',
      strongMark: 'rgb(196 106 72 / 19%)',
      em: '#3b635e',
      inlineBg: '#e7eeeb',
      inlineBorder: 'rgb(45 115 108 / 22%)',
      inlineInk: '#1e5c56',
      link: '#235d8c',
      marker: '#c25539',
      quoteBar: '#2d736c',
      selection: 'rgb(45 115 108 / 18%)',
      selectionHex: '#2d736c',
      dataPosInk: '#1e6e50',
      dataPosBg: 'rgb(30 110 80 / 11%)',
      dataNegInk: '#b83b32',
      dataNegBg: 'rgb(184 59 50 / 11%)',
      dataNumInk: '#1f5d7a',
      dataNumBg: 'rgb(31 93 122 / 10%)',
      dataVerInk: '#6a4c8a',
      dataVerBg: 'rgb(106 76 138 / 10%)',
    }),
    dark: Object.freeze({
      canvas: '#171a1a',
      sidebar: '#111414',
      surface: '#202524',
      raised: '#29302f',
      bubble: '#232b2a',
      field: '#202524',
      code: '#121515',
      codeBar: '#1d2222',
      quote: '#1d2322',
      tableHead: '#202626',
      tableStripe: 'rgb(192 232 224 / 2.5%)',
      ink: '#eaece8',
      secondary: '#b4bebc',
      muted: '#869290',
      inverse: '#141818',
      borderSoft: 'rgb(210 236 230 / 8%)',
      border: 'rgb(210 236 230 / 14%)',
      borderBold: 'rgb(210 236 230 / 24%)',
      hover: 'rgb(214 240 235 / 6%)',
      selected: 'rgb(108 184 174 / 15%)',
      accent: '#6db9ae',
      accentInk: '#8cd0c6',
      accentSoft: '#1f3936',
      accentGlow: 'rgb(109 185 174 / 20%)',
      action: '#4f9e93',
      actionHover: '#62b1a6',
      h1: '#f0f3ef',
      h2: '#82cbc0',
      h3: '#e39678',
      strongInk: '#e8997b',
      strongMark: 'rgb(226 142 104 / 22%)',
      em: '#a8ccc6',
      inlineBg: '#1f2928',
      inlineBorder: 'rgb(109 185 174 / 26%)',
      inlineInk: '#8fd4ca',
      link: '#87bae8',
      marker: '#df8669',
      quoteBar: '#6db9ae',
      selection: 'rgb(109 185 174 / 26%)',
      selectionHex: '#6db9ae',
      dataPosInk: '#7cd4aa',
      dataPosBg: 'rgb(124 212 170 / 14%)',
      dataNegInk: '#f08e84',
      dataNegBg: 'rgb(240 142 132 / 14%)',
      dataNumInk: '#86c5e8',
      dataNumBg: 'rgb(134 197 232 / 13%)',
      dataVerInk: '#c8a8eb',
      dataVerBg: 'rgb(200 168 235 / 13%)',
    }),
  }),
});

export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

export function normalizeHex(value) {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  if (!HEX_COLOR_RE.test(trimmed)) return null;
  if (trimmed.length === 4) {
    const [, r, g, b] = trimmed;
    return `#${r}${r}${g}${g}${b}${b}`.toLowerCase();
  }
  return trimmed.toLowerCase();
}

export function hexToRgb(hex) {
  const norm = normalizeHex(hex);
  if (!norm) return [0, 0, 0];
  return [
    parseInt(norm.slice(1, 3), 16),
    parseInt(norm.slice(3, 5), 16),
    parseInt(norm.slice(5, 7), 16),
  ];
}

export function rgbToHex(r, g, b) {
  const toByte = (v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0');
  return `#${toByte(r)}${toByte(g)}${toByte(b)}`;
}

export function hexToHsl(hex) {
  const [r0, g0, b0] = hexToRgb(hex);
  const r = r0 / 255;
  const g = g0 / 255;
  const b = b0 / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  const d = max - min;
  if (d === 0) return { h: 0, s: 0, l: Math.round(l * 100) };
  const s = d / (1 - Math.abs(2 * l - 1));
  let h;
  if (max === r) h = ((g - b) / d) % 6;
  else if (max === g) h = (b - r) / d + 2;
  else h = (r - g) / d + 4;
  h = Math.round(h * 60);
  if (h < 0) h += 360;
  return {
    h: h % 360,
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

export function hslToHex(h, s, l) {
  const hh = ((Number(h) % 360) + 360) % 360;
  const ss = clamp(Number(s), 0, 100) / 100;
  const ll = clamp(Number(l), 0, 100) / 100;
  const c = (1 - Math.abs(2 * ll - 1)) * ss;
  const x = c * (1 - Math.abs(((hh / 60) % 2) - 1));
  const m = ll - c / 2;
  let r = 0;
  let g = 0;
  let b = 0;
  if (hh < 60) [r, g, b] = [c, x, 0];
  else if (hh < 120) [r, g, b] = [x, c, 0];
  else if (hh < 180) [r, g, b] = [0, c, x];
  else if (hh < 240) [r, g, b] = [0, x, c];
  else if (hh < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  return rgbToHex((r + m) * 255, (g + m) * 255, (b + m) * 255);
}

export function mixHex(hexA, hexB, weightA) {
  const w = clamp(weightA, 0, 1);
  const [r1, g1, b1] = hexToRgb(hexA);
  const [r2, g2, b2] = hexToRgb(hexB);
  return rgbToHex(r1 * w + r2 * (1 - w), g1 * w + g2 * (1 - w), b1 * w + b2 * (1 - w));
}

export function rgbaFromHex(hex, alphaPercent) {
  const [r, g, b] = hexToRgb(hex);
  const pct = clamp(Math.round(alphaPercent * 10) / 10, 0, 100);
  return `rgb(${r} ${g} ${b} / ${pct}%)`;
}

export function relativeLuminance(hex) {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(hexA, hexB) {
  const l1 = relativeLuminance(hexA);
  const l2 = relativeLuminance(hexB);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function paletteShortKey(palette, scheme) {
  const p =
    palette === 'atelier-folio'
      ? 'folio'
      : palette === 'ink-celadon'
        ? 'celadon'
        : 'washi';
  const s = scheme === 'dark' ? 'dark' : 'light';
  return `${p}-${s}`;
}

export function getBasePalette(palette, scheme) {
  const p = BASE_PALETTES[palette] || BASE_PALETTES['washi-clay'];
  return scheme === 'dark' ? p.dark : p.light;
}

export function getDefaultCanvasHsl(palette, scheme) {
  const base = getBasePalette(palette, scheme);
  const hsl = hexToHsl(base.canvas);
  const bounds = LIGHT_RANGE[scheme === 'dark' ? 'dark' : 'light'];
  return {
    h: hsl.h,
    s: hsl.s,
    l: clamp(hsl.l, bounds.min, bounds.max),
  };
}

export function resolveThemeTokens(palette, scheme, schemeCustom) {
  const isDark = scheme === 'dark';
  const base = getBasePalette(palette, scheme);
  const c = schemeCustom && typeof schemeCustom === 'object' ? schemeCustom : {};
  const tokens = { ...base };
  const overrides = {};

  const set = (key, val) => {
    tokens[key] = val;
    overrides[key] = val;
  };

  const defaultHsl = getDefaultCanvasHsl(palette, scheme);
  const hasCanvasTune =
    c.canvasHue !== null && c.canvasHue !== undefined ||
    c.canvasSat !== null && c.canvasSat !== undefined ||
    c.canvasLight !== null && c.canvasLight !== undefined;

  const h = c.canvasHue != null ? clamp(Math.round(c.canvasHue), 0, 360) % 360 : defaultHsl.h;
  const s = c.canvasSat != null ? clamp(Math.round(c.canvasSat), 0, 100) : defaultHsl.s;
  const bounds = LIGHT_RANGE[isDark ? 'dark' : 'light'];
  const l = c.canvasLight != null ? clamp(Math.round(c.canvasLight), bounds.min, bounds.max) : defaultHsl.l;

  if (hasCanvasTune) {
    const canvasHex = hslToHex(h, s, l);
    set('canvas', canvasHex);
    if (!isDark) {
      set('sidebar', hslToHex(h, clamp(s * 0.94, 0, 100), clamp(l - 3.3, 76, 97)));
      const surf = hslToHex(h, clamp(s * 0.72, 0, 100), clamp(l + 2.8, 86, 99.6));
      set('surface', surf);
      set('field', surf);
      set('raised', hslToHex(h, clamp(s * 0.92, 0, 100), clamp(l - 2.6, 78, 97)));
      set('bubble', hslToHex(h, clamp(s * 0.95, 0, 100), clamp(l - 5.2, 74, 95)));
      set('code', hslToHex(h, clamp(s * 0.86, 0, 100), clamp(l - 1.9, 79, 97.5)));
      set('codeBar', hslToHex(h, clamp(s * 0.9, 0, 100), clamp(l - 4.7, 75, 95.5)));
      set('quote', hslToHex(h, clamp(s * 0.98, 0, 100), clamp(l - 2.5, 78, 97)));
      set('tableHead', hslToHex(h, clamp(s * 0.92, 0, 100), clamp(l - 4.1, 76, 96)));
      const stripeBase = hslToHex(h, clamp(s * 0.7, 0, 42), 36);
      set('tableStripe', rgbaFromHex(stripeBase, 4));
      const borderBase = hslToHex(h, clamp(s * 0.65, 0, 34), 26);
      set('borderSoft', rgbaFromHex(borderBase, 9));
      set('border', rgbaFromHex(borderBase, 16));
      set('borderBold', rgbaFromHex(borderBase, 28));
      set('hover', rgbaFromHex(borderBase, 5.5));
      set('inlineBg', hslToHex(h, clamp(s * 0.9, 0, 100), clamp(l - 4.2, 76, 96)));
      set('inverse', surf);
    } else {
      set('sidebar', hslToHex(h, clamp(s * 1.05, 0, 100), clamp(l - 2.6, 3.5, 20)));
      const surf = hslToHex(h, clamp(s * 0.92, 0, 100), clamp(l + 3.8, 10, 31));
      set('surface', surf);
      set('field', surf);
      set('raised', hslToHex(h, clamp(s * 0.9, 0, 100), clamp(l + 7.0, 13, 36)));
      set('bubble', hslToHex(h, clamp(s * 0.96, 0, 100), clamp(l + 5.6, 12, 34)));
      set('code', hslToHex(h, clamp(s * 1.0, 0, 100), clamp(l - 2.0, 4, 21)));
      set('codeBar', hslToHex(h, clamp(s * 0.95, 0, 100), clamp(l + 2.4, 8.5, 29)));
      set('quote', hslToHex(h, clamp(s * 0.96, 0, 100), clamp(l + 2.8, 9, 29.5)));
      set('tableHead', hslToHex(h, clamp(s * 0.92, 0, 100), clamp(l + 3.4, 9.5, 30.5)));
      const stripeBase = hslToHex(h, clamp(s * 0.85, 0, 44), 86);
      set('tableStripe', rgbaFromHex(stripeBase, 2.8));
      const borderBase = hslToHex(h, clamp(s * 0.78, 0, 38), 88);
      set('borderSoft', rgbaFromHex(borderBase, 8));
      set('border', rgbaFromHex(borderBase, 14));
      set('borderBold', rgbaFromHex(borderBase, 24));
      set('hover', rgbaFromHex(borderBase, 6));
      set('inlineBg', hslToHex(h, clamp(s * 0.92, 0, 100), clamp(l + 4.8, 11, 33)));
      set('inverse', hslToHex(h, clamp(s * 0.9, 0, 100), clamp(l - 1.5, 4, 18)));
    }
  }

  // Primary accent override
  const accentHex = normalizeHex(c.accent);
  if (accentHex) {
    set('accent', accentHex);
    set('accentInk', isDark ? mixHex(accentHex, '#ffffff', 0.8) : mixHex(accentHex, '#000000', 0.8));
    set('accentSoft', mixHex(accentHex, tokens.canvas, isDark ? 0.24 : 0.18));
    set('accentGlow', rgbaFromHex(accentHex, isDark ? 22 : 18));
    set('action', isDark ? mixHex(accentHex, '#000000', 0.88) : mixHex(accentHex, '#000000', 0.92));
    set('actionHover', isDark ? accentHex : mixHex(accentHex, '#000000', 0.78));
    set('selected', rgbaFromHex(accentHex, isDark ? 15 : 12));
    set('marker', accentHex);
    set('quoteBar', accentHex);
    set('selection', rgbaFromHex(accentHex, isDark ? 26 : 19));
    tokens.selectionHex = accentHex;
  }

  // Main ink & secondary copy overrides
  const inkHex = normalizeHex(c.ink);
  if (inkHex) {
    set('ink', inkHex);
    set('secondary', mixHex(inkHex, tokens.canvas, isDark ? 0.76 : 0.72));
    set('muted', mixHex(inkHex, tokens.canvas, isDark ? 0.56 : 0.54));
  }
  const secondaryHex = normalizeHex(c.secondary);
  if (secondaryHex) {
    set('secondary', secondaryHex);
    if (!inkHex) {
      set('muted', mixHex(secondaryHex, tokens.canvas, 0.76));
    }
  }

  // Headings (outer control drives H2; advanced drives H1 & H3)
  const headingHex = normalizeHex(c.heading);
  if (headingHex) {
    set('h2', headingHex);
  }
  const h1Hex = normalizeHex(c.h1);
  if (h1Hex) set('h1', h1Hex);
  const h3Hex = normalizeHex(c.h3);
  if (h3Hex) set('h3', h3Hex);

  // Strong emphasis override (serves both ink & highlighter modes)
  const strongHex = normalizeHex(c.strong);
  if (strongHex) {
    set('strongInk', strongHex);
    set('strongMark', rgbaFromHex(strongHex, isDark ? 28 : 26));
  }

  // Inline code pill override
  const inlineCodeHex = normalizeHex(c.inlineCode);
  if (inlineCodeHex) {
    set('inlineInk', inlineCodeHex);
    set('inlineBorder', rgbaFromHex(inlineCodeHex, isDark ? 28 : 22));
    set('inlineBg', mixHex(inlineCodeHex, tokens.canvas, isDark ? 0.16 : 0.1));
  }
  const inlineBgHex = normalizeHex(c.inlineBg);
  if (inlineBgHex) {
    set('inlineBg', inlineBgHex);
  }

  // Blockquote overrides
  const quoteBarHex = normalizeHex(c.quoteBar);
  if (quoteBarHex) set('quoteBar', quoteBarHex);
  const quoteBgHex = normalizeHex(c.quoteBg);
  if (quoteBgHex) set('quote', quoteBgHex);

  // Selection highlight override
  const selectionHex = normalizeHex(c.selection);
  if (selectionHex) {
    set('selection', rgbaFromHex(selectionHex, isDark ? 34 : 26));
    tokens.selectionHex = selectionHex;
  }

  // Data metric coloring overrides
  const dataOverrides = {};
  const dataPosHex = normalizeHex(c.dataPos);
  if (dataPosHex) {
    const bg = rgbaFromHex(dataPosHex, isDark ? 15 : 12);
    set('dataPosInk', dataPosHex);
    set('dataPosBg', bg);
    dataOverrides.pos = { color: dataPosHex, bg };
  }
  const dataNegHex = normalizeHex(c.dataNeg);
  if (dataNegHex) {
    const bg = rgbaFromHex(dataNegHex, isDark ? 15 : 12);
    set('dataNegInk', dataNegHex);
    set('dataNegBg', bg);
    dataOverrides.neg = { color: dataNegHex, bg };
  }
  const dataNumHex = normalizeHex(c.dataNum);
  if (dataNumHex) {
    const bg = rgbaFromHex(dataNumHex, isDark ? 14 : 11);
    set('dataNumInk', dataNumHex);
    set('dataNumBg', bg);
    dataOverrides.num = { color: dataNumHex, bg };
  }
  const dataVerHex = normalizeHex(c.dataVer);
  if (dataVerHex) {
    const bg = rgbaFromHex(dataVerHex, isDark ? 14 : 11);
    set('dataVerInk', dataVerHex);
    set('dataVerBg', bg);
    dataOverrides.ver = { color: dataVerHex, bg };
  }

  return {
    tokens,
    overrides,
    dataOverrides,
    canvasHsl: { h, s, l },
    hasCustom: Object.keys(overrides).length > 0,
    hasCanvasTune,
  };
}

const TOKEN_TO_CSS_VAR = Object.freeze({
  canvas: '--wc-canvas',
  sidebar: '--wc-sidebar',
  surface: '--wc-surface',
  raised: '--wc-raised',
  bubble: '--wc-bubble',
  field: '--wc-field',
  code: '--wc-code',
  codeBar: '--wc-code-bar',
  quote: '--wc-quote',
  tableHead: '--wc-table-head',
  tableStripe: '--wc-table-stripe',
  ink: '--wc-ink',
  secondary: '--wc-secondary',
  muted: '--wc-muted',
  inverse: '--wc-inverse',
  borderSoft: '--wc-border-soft',
  border: '--wc-border',
  borderBold: '--wc-border-bold',
  hover: '--wc-hover',
  selected: '--wc-selected',
  accent: '--wc-accent',
  accentInk: '--wc-accent-ink',
  accentSoft: '--wc-accent-soft',
  accentGlow: '--wc-accent-glow',
  action: '--wc-action',
  actionHover: '--wc-action-hover',
  h1: '--wc-h1',
  h2: '--wc-h2',
  h3: '--wc-h3',
  strongInk: '--wc-strong-ink',
  strongMark: '--wc-strong-mark',
  em: '--wc-em',
  inlineBg: '--wc-inline-bg',
  inlineBorder: '--wc-inline-border',
  inlineInk: '--wc-inline-ink',
  link: '--wc-link',
  marker: '--wc-marker',
  quoteBar: '--wc-quote-bar',
  selection: '--wc-selection',
  dataPosInk: '--wc-data-pos-ink',
  dataPosBg: '--wc-data-pos-bg',
  dataNegInk: '--wc-data-neg-ink',
  dataNegBg: '--wc-data-neg-bg',
  dataNumInk: '--wc-data-num-ink',
  dataNumBg: '--wc-data-num-bg',
  dataVerInk: '--wc-data-ver-ink',
  dataVerBg: '--wc-data-ver-bg',
});

export function buildOverrideCss({ target, palette, scheme, custom, dataColoring }) {
  if (!scheme) return '';
  const schemeCustom = custom && typeof custom === 'object' ? custom[scheme] : null;
  const resolved = resolveThemeTokens(palette, scheme, schemeCustom);
  if (!resolved.hasCustom) return '';

  const decls = [];
  for (const [key, value] of Object.entries(resolved.overrides)) {
    const cssVar = TOKEN_TO_CSS_VAR[key];
    if (cssVar && typeof value === 'string') {
      decls.push(`${cssVar}: ${value};`);
    }
  }

  const selector =
    target === 'desktop'
      ? `:root[data-cx-washi-clay-active][data-cx-washi-clay-active][data-cx-washi-clay-palette-${palette}][data-cx-washi-clay-${scheme}]`
      : `html[data-cx-ext-washi-clay-active][data-cx-ext-washi-clay-active][data-cx-ext-washi-clay-palette-${palette}][data-cx-ext-washi-clay-${scheme}]`;

  const blocks = [];
  if (decls.length > 0) {
    blocks.push(`${selector} {\n  ${decls.join('\n  ')}\n}`);
  }

  if (dataColoring) {
    const prefix = paletteShortKey(palette, scheme);
    for (const kind of ['pos', 'neg', 'num', 'ver']) {
      const entry = resolved.dataOverrides[kind];
      if (entry) {
        blocks.push(`::highlight(wc-${prefix}-${kind}) { color: ${entry.color}; background-color: ${entry.bg}; }`);
      }
    }
  }

  if (blocks.length === 0) return '';
  return `@media (forced-colors: none) {\n${blocks.join('\n')}\n}`;
}
