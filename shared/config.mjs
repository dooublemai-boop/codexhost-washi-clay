import { LIGHT_RANGE, clamp, normalizeHex } from './palette.mjs';

export const PALETTES = ['washi-clay', 'atelier-folio', 'ink-celadon'];
export const MODES = ['follow', 'light', 'dark', 'native'];
export const EMPHASIS_STYLES = ['ink', 'marker', 'classic'];
export const FONT_PRESETS = ['mixed', 'sans', 'serif'];
export const GRAIN_LEVELS = ['off', 'fine', 'rich', 'heavy'];

export const CUSTOM_COLOR_KEYS = Object.freeze([
  'accent',
  'heading',
  'ink',
  'strong',
  'inlineCode',
  'quoteBar',
  'selection',
  'h1',
  'h3',
  'secondary',
  'quoteBg',
  'inlineBg',
  'dataPos',
  'dataNeg',
  'dataNum',
  'dataVer',
]);

export const EMPTY_SCHEME_CUSTOM = Object.freeze({
  canvasHue: null,
  canvasSat: null,
  canvasLight: null,
  accent: null,
  heading: null,
  ink: null,
  strong: null,
  inlineCode: null,
  quoteBar: null,
  selection: null,
  h1: null,
  h3: null,
  secondary: null,
  quoteBg: null,
  inlineBg: null,
  dataPos: null,
  dataNeg: null,
  dataNum: null,
  dataVer: null,
});

export function createEmptyCustom() {
  return {
    light: { ...EMPTY_SCHEME_CUSTOM },
    dark: { ...EMPTY_SCHEME_CUSTOM },
  };
}

export const DEFAULT_PREFS = Object.freeze({
  palette: 'washi-clay',
  mode: 'follow',
  emphasis: 'ink',
  font: 'mixed',
  grain: 'fine',
  dataColoring: true,
  custom: Object.freeze({
    light: EMPTY_SCHEME_CUSTOM,
    dark: EMPTY_SCHEME_CUSTOM,
  }),
});

function pick(list, value, fallback) {
  return typeof value === 'string' && list.includes(value) ? value : fallback;
}

function readNumberOrNull(value, min, max) {
  if (value === null || value === undefined || value === '') return null;
  const num = Number(value);
  if (!Number.isFinite(num)) return null;
  return clamp(Math.round(num), min, max);
}

export function readSchemeCustom(raw, scheme) {
  const src = raw && typeof raw === 'object' ? raw : {};
  const bounds = LIGHT_RANGE[scheme === 'dark' ? 'dark' : 'light'];
  const out = {
    canvasHue: readNumberOrNull(src.canvasHue, 0, 360),
    canvasSat: readNumberOrNull(src.canvasSat, 0, 100),
    canvasLight: readNumberOrNull(src.canvasLight, bounds.min, bounds.max),
  };
  if (out.canvasHue === 360) out.canvasHue = 0;
  for (const key of CUSTOM_COLOR_KEYS) {
    out[key] = normalizeHex(src[key]);
  }
  return out;
}

export function readPrefs(raw) {
  const src = raw && typeof raw === 'object' ? raw : {};
  const rawCustom = src.custom && typeof src.custom === 'object' ? src.custom : {};
  return {
    palette: pick(PALETTES, src.palette, DEFAULT_PREFS.palette),
    mode: pick(MODES, src.mode, DEFAULT_PREFS.mode),
    emphasis: pick(EMPHASIS_STYLES, src.emphasis, DEFAULT_PREFS.emphasis),
    font: pick(FONT_PRESETS, src.font, DEFAULT_PREFS.font),
    grain: pick(GRAIN_LEVELS, src.grain, DEFAULT_PREFS.grain),
    dataColoring: typeof src.dataColoring === 'boolean' ? src.dataColoring : DEFAULT_PREFS.dataColoring,
    custom: {
      light: readSchemeCustom(rawCustom.light, 'light'),
      dark: readSchemeCustom(rawCustom.dark, 'dark'),
    },
  };
}

export function clonePrefs(prefs) {
  const clean = readPrefs(prefs);
  return {
    ...clean,
    custom: {
      light: { ...clean.custom.light },
      dark: { ...clean.custom.dark },
    },
  };
}

export function compactSchemeCustom(schemeCustom) {
  const out = {};
  if (!schemeCustom || typeof schemeCustom !== 'object') return out;
  for (const [k, v] of Object.entries(schemeCustom)) {
    if (v !== null && v !== undefined) out[k] = v;
  }
  return out;
}

export function serializePrefsForStorage(prefs) {
  const clean = readPrefs(prefs);
  return {
    palette: clean.palette,
    mode: clean.mode,
    emphasis: clean.emphasis,
    font: clean.font,
    grain: clean.grain,
    dataColoring: clean.dataColoring,
    custom: {
      light: compactSchemeCustom(clean.custom.light),
      dark: compactSchemeCustom(clean.custom.dark),
    },
  };
}

export function countSchemeCustom(schemeCustom) {
  if (!schemeCustom || typeof schemeCustom !== 'object') return 0;
  let count = 0;
  if (
    schemeCustom.canvasHue !== null ||
    schemeCustom.canvasSat !== null ||
    schemeCustom.canvasLight !== null
  ) {
    count++;
  }
  for (const key of CUSTOM_COLOR_KEYS) {
    if (schemeCustom[key] !== null) count++;
  }
  return count;
}

export function hasSchemeCustom(schemeCustom) {
  return countSchemeCustom(schemeCustom) > 0;
}

export function resolveScheme(mode, hostScheme) {
  if (mode === 'native') return null;
  if (mode === 'light' || mode === 'dark') return mode;
  return hostScheme === 'dark' ? 'dark' : 'light';
}

export function buildMarkers(prefs, scheme) {
  if (!scheme) return [];
  const list = [
    'active',
    scheme,
    `palette-${prefs.palette}`,
    `em-${prefs.emphasis}`,
    `font-${prefs.font}`,
  ];
  if (prefs.grain !== 'off') list.push(`grain-${prefs.grain}`);
  if (prefs.dataColoring) list.push('data-on');
  if (prefs.custom && hasSchemeCustom(prefs.custom[scheme])) list.push('custom');
  return list;
}

function schemeCustomEqual(a, b) {
  if (a.canvasHue !== b.canvasHue || a.canvasSat !== b.canvasSat || a.canvasLight !== b.canvasLight) {
    return false;
  }
  for (const key of CUSTOM_COLOR_KEYS) {
    if (a[key] !== b[key]) return false;
  }
  return true;
}

export function prefsEqual(a, b) {
  return (
    a.palette === b.palette &&
    a.mode === b.mode &&
    a.emphasis === b.emphasis &&
    a.font === b.font &&
    a.grain === b.grain &&
    a.dataColoring === b.dataColoring &&
    schemeCustomEqual(a.custom.light, b.custom.light) &&
    schemeCustomEqual(a.custom.dark, b.custom.dark)
  );
}

export function exportPresetJson(prefs) {
  return JSON.stringify(
    {
      schema: 'washi-clay-preset/v1',
      ...serializePrefsForStorage(prefs),
    },
    null,
    2,
  );
}

export function importPresetJson(rawText) {
  if (typeof rawText !== 'string' || !rawText.trim()) return null;
  try {
    const parsed = JSON.parse(rawText);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
    const hasKnownField =
      'palette' in parsed ||
      'mode' in parsed ||
      'emphasis' in parsed ||
      'font' in parsed ||
      'grain' in parsed ||
      'dataColoring' in parsed ||
      'custom' in parsed;
    if (!hasKnownField) return null;
    return readPrefs(parsed);
  } catch {
    return null;
  }
}
