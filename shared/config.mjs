export const PALETTES = ['washi-clay', 'atelier-folio', 'ink-celadon'];
export const MODES = ['follow', 'light', 'dark', 'native'];
export const EMPHASIS_STYLES = ['ink', 'marker', 'classic'];
export const FONT_PRESETS = ['mixed', 'sans', 'serif'];
export const GRAIN_LEVELS = ['off', 'fine', 'rich', 'heavy'];

export const DEFAULT_PREFS = Object.freeze({
  palette: 'washi-clay',
  mode: 'follow',
  emphasis: 'ink',
  font: 'mixed',
  grain: 'fine',
  dataColoring: true,
});

function pick(list, value, fallback) {
  return typeof value === 'string' && list.includes(value) ? value : fallback;
}

export function readPrefs(raw) {
  const src = raw && typeof raw === 'object' ? raw : {};
  return {
    palette: pick(PALETTES, src.palette, DEFAULT_PREFS.palette),
    mode: pick(MODES, src.mode, DEFAULT_PREFS.mode),
    emphasis: pick(EMPHASIS_STYLES, src.emphasis, DEFAULT_PREFS.emphasis),
    font: pick(FONT_PRESETS, src.font, DEFAULT_PREFS.font),
    grain: pick(GRAIN_LEVELS, src.grain, DEFAULT_PREFS.grain),
    dataColoring: typeof src.dataColoring === 'boolean' ? src.dataColoring : DEFAULT_PREFS.dataColoring,
  };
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
  return list;
}

export function prefsEqual(a, b) {
  return (
    a.palette === b.palette &&
    a.mode === b.mode &&
    a.emphasis === b.emphasis &&
    a.font === b.font &&
    a.grain === b.grain &&
    a.dataColoring === b.dataColoring
  );
}
