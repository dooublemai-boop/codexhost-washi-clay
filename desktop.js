(function () {
  'use strict';

  var PALETTES = ['washi-clay', 'atelier-folio', 'ink-celadon'];
  var MODES = ['follow', 'light', 'dark', 'native'];
  var EMPHASIS_STYLES = ['ink', 'marker', 'classic'];
  var FONT_PRESETS = ['mixed', 'sans', 'serif'];
  var GRAIN_LEVELS = ['off', 'fine', 'rich', 'heavy'];

  var LIGHT_RANGE = {
    light: { min: 84, max: 99 },
    dark: { min: 6, max: 24 },
  };
  var HEX_COLOR_RE = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;
  var CUSTOM_COLOR_KEYS = [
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
  ];

  var BASE_CANVAS = {
    'washi-clay': { light: '#f7f3ea', dark: '#1b1916' },
    'atelier-folio': { light: '#faf7f0', dark: '#1e1b17' },
    'ink-celadon': { light: '#f5f5ef', dark: '#171a1a' },
  };

  var TOKEN_TO_CSS_VAR = {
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
  };

  var ALL_PALETTE_PREFIXES = [
    'washi-light',
    'washi-dark',
    'folio-light',
    'folio-dark',
    'celadon-light',
    'celadon-dark',
  ];
  var METRIC_KINDS = ['pos', 'neg', 'num', 'ver'];

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function normalizeHex(value) {
    if (typeof value !== 'string') return null;
    var trimmed = value.trim();
    if (!HEX_COLOR_RE.test(trimmed)) return null;
    if (trimmed.length === 4) {
      return (
        '#' +
        trimmed.charAt(1) + trimmed.charAt(1) +
        trimmed.charAt(2) + trimmed.charAt(2) +
        trimmed.charAt(3) + trimmed.charAt(3)
      ).toLowerCase();
    }
    return trimmed.toLowerCase();
  }

  function hexToRgb(hex) {
    var norm = normalizeHex(hex);
    if (!norm) return [0, 0, 0];
    return [
      parseInt(norm.slice(1, 3), 16),
      parseInt(norm.slice(3, 5), 16),
      parseInt(norm.slice(5, 7), 16),
    ];
  }

  function rgbToHex(r, g, b) {
    function toByte(v) {
      var s = clamp(Math.round(v), 0, 255).toString(16);
      return s.length < 2 ? '0' + s : s;
    }
    return '#' + toByte(r) + toByte(g) + toByte(b);
  }

  function hexToHsl(hex) {
    var rgb = hexToRgb(hex);
    var r = rgb[0] / 255;
    var g = rgb[1] / 255;
    var b = rgb[2] / 255;
    var max = Math.max(r, g, b);
    var min = Math.min(r, g, b);
    var l = (max + min) / 2;
    var d = max - min;
    if (d === 0) return { h: 0, s: 0, l: Math.round(l * 100) };
    var s = d / (1 - Math.abs(2 * l - 1));
    var h;
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h = Math.round(h * 60);
    if (h < 0) h += 360;
    return { h: h % 360, s: Math.round(s * 100), l: Math.round(l * 100) };
  }

  function hslToHex(h, s, l) {
    var hh = ((Number(h) % 360) + 360) % 360;
    var ss = clamp(Number(s), 0, 100) / 100;
    var ll = clamp(Number(l), 0, 100) / 100;
    var c = (1 - Math.abs(2 * ll - 1)) * ss;
    var x = c * (1 - Math.abs(((hh / 60) % 2) - 1));
    var m = ll - c / 2;
    var r = 0, g = 0, b = 0;
    if (hh < 60) { r = c; g = x; }
    else if (hh < 120) { r = x; g = c; }
    else if (hh < 180) { g = c; b = x; }
    else if (hh < 240) { g = x; b = c; }
    else if (hh < 300) { r = x; b = c; }
    else { r = c; b = x; }
    return rgbToHex((r + m) * 255, (g + m) * 255, (b + m) * 255);
  }

  function mixHex(hexA, hexB, weightA) {
    var w = clamp(weightA, 0, 1);
    var a = hexToRgb(hexA);
    var b = hexToRgb(hexB);
    return rgbToHex(a[0] * w + b[0] * (1 - w), a[1] * w + b[1] * (1 - w), a[2] * w + b[2] * (1 - w));
  }

  function rgbaFromHex(hex, alphaPercent) {
    var rgb = hexToRgb(hex);
    var pct = clamp(Math.round(alphaPercent * 10) / 10, 0, 100);
    return 'rgb(' + rgb[0] + ' ' + rgb[1] + ' ' + rgb[2] + ' / ' + pct + '%)';
  }

  function paletteKey(palette, scheme) {
    var p =
      palette === 'atelier-folio'
        ? 'folio'
        : palette === 'ink-celadon'
          ? 'celadon'
          : 'washi';
    var s = scheme === 'dark' ? 'dark' : 'light';
    return p + '-' + s;
  }

  function readNumberOrNull(value, min, max) {
    if (value === null || value === undefined || value === '') return null;
    var num = Number(value);
    if (!Number.isFinite(num)) return null;
    return clamp(Math.round(num), min, max);
  }

  function readSchemeCustom(raw, scheme) {
    var src = raw && typeof raw === 'object' ? raw : {};
    var bounds = LIGHT_RANGE[scheme === 'dark' ? 'dark' : 'light'];
    var out = {
      canvasHue: readNumberOrNull(src.canvasHue, 0, 360),
      canvasSat: readNumberOrNull(src.canvasSat, 0, 100),
      canvasLight: readNumberOrNull(src.canvasLight, bounds.min, bounds.max),
    };
    if (out.canvasHue === 360) out.canvasHue = 0;
    for (var i = 0; i < CUSTOM_COLOR_KEYS.length; i++) {
      var key = CUSTOM_COLOR_KEYS[i];
      out[key] = normalizeHex(src[key]);
    }
    return out;
  }

  function hasSchemeCustom(sc) {
    if (!sc || typeof sc !== 'object') return false;
    if (sc.canvasHue !== null || sc.canvasSat !== null || sc.canvasLight !== null) return true;
    for (var i = 0; i < CUSTOM_COLOR_KEYS.length; i++) {
      if (sc[CUSTOM_COLOR_KEYS[i]] !== null) return true;
    }
    return false;
  }

  function buildDesktopOverrideCss(palette, scheme, custom, dataColoring) {
    if (!scheme || !custom) return '';
    var c = custom[scheme];
    if (!c || !hasSchemeCustom(c)) return '';

    var isDark = scheme === 'dark';
    var baseCanvasHex = (BASE_CANVAS[palette] || BASE_CANVAS['washi-clay'])[isDark ? 'dark' : 'light'];
    var defaultHsl = hexToHsl(baseCanvasHex);
    var bounds = LIGHT_RANGE[isDark ? 'dark' : 'light'];
    defaultHsl.l = clamp(defaultHsl.l, bounds.min, bounds.max);

    var overrides = {};
    var canvasHex = baseCanvasHex;

    var hasCanvasTune =
      c.canvasHue !== null || c.canvasSat !== null || c.canvasLight !== null;

    if (hasCanvasTune) {
      var h = c.canvasHue !== null ? clamp(Math.round(c.canvasHue), 0, 360) % 360 : defaultHsl.h;
      var s = c.canvasSat !== null ? clamp(Math.round(c.canvasSat), 0, 100) : defaultHsl.s;
      var l = c.canvasLight !== null ? clamp(Math.round(c.canvasLight), bounds.min, bounds.max) : defaultHsl.l;
      canvasHex = hslToHex(h, s, l);
      overrides.canvas = canvasHex;
      if (!isDark) {
        overrides.sidebar = hslToHex(h, clamp(s * 0.94, 0, 100), clamp(l - 3.3, 76, 97));
        var surfL = hslToHex(h, clamp(s * 0.72, 0, 100), clamp(l + 2.8, 86, 99.6));
        overrides.surface = surfL;
        overrides.field = surfL;
        overrides.raised = hslToHex(h, clamp(s * 0.92, 0, 100), clamp(l - 2.6, 78, 97));
        overrides.bubble = hslToHex(h, clamp(s * 0.95, 0, 100), clamp(l - 5.2, 74, 95));
        overrides.code = hslToHex(h, clamp(s * 0.86, 0, 100), clamp(l - 1.9, 79, 97.5));
        overrides.codeBar = hslToHex(h, clamp(s * 0.9, 0, 100), clamp(l - 4.7, 75, 95.5));
        overrides.quote = hslToHex(h, clamp(s * 0.98, 0, 100), clamp(l - 2.5, 78, 97));
        overrides.tableHead = hslToHex(h, clamp(s * 0.92, 0, 100), clamp(l - 4.1, 76, 96));
        var stripeL = hslToHex(h, clamp(s * 0.7, 0, 42), 36);
        overrides.tableStripe = rgbaFromHex(stripeL, 4);
        var borderL = hslToHex(h, clamp(s * 0.65, 0, 34), 26);
        overrides.borderSoft = rgbaFromHex(borderL, 9);
        overrides.border = rgbaFromHex(borderL, 16);
        overrides.borderBold = rgbaFromHex(borderL, 28);
        overrides.hover = rgbaFromHex(borderL, 5.5);
        overrides.inlineBg = hslToHex(h, clamp(s * 0.9, 0, 100), clamp(l - 4.2, 76, 96));
        overrides.inverse = surfL;
      } else {
        overrides.sidebar = hslToHex(h, clamp(s * 1.05, 0, 100), clamp(l - 2.6, 3.5, 20));
        var surfD = hslToHex(h, clamp(s * 0.92, 0, 100), clamp(l + 3.8, 10, 31));
        overrides.surface = surfD;
        overrides.field = surfD;
        overrides.raised = hslToHex(h, clamp(s * 0.9, 0, 100), clamp(l + 7.0, 13, 36));
        overrides.bubble = hslToHex(h, clamp(s * 0.96, 0, 100), clamp(l + 5.6, 12, 34));
        overrides.code = hslToHex(h, clamp(s * 1.0, 0, 100), clamp(l - 2.0, 4, 21));
        overrides.codeBar = hslToHex(h, clamp(s * 0.95, 0, 100), clamp(l + 2.4, 8.5, 29));
        overrides.quote = hslToHex(h, clamp(s * 0.96, 0, 100), clamp(l + 2.8, 9, 29.5));
        overrides.tableHead = hslToHex(h, clamp(s * 0.92, 0, 100), clamp(l + 3.4, 9.5, 30.5));
        var stripeD = hslToHex(h, clamp(s * 0.85, 0, 44), 86);
        overrides.tableStripe = rgbaFromHex(stripeD, 2.8);
        var borderD = hslToHex(h, clamp(s * 0.78, 0, 38), 88);
        overrides.borderSoft = rgbaFromHex(borderD, 8);
        overrides.border = rgbaFromHex(borderD, 14);
        overrides.borderBold = rgbaFromHex(borderD, 24);
        overrides.hover = rgbaFromHex(borderD, 6);
        overrides.inlineBg = hslToHex(h, clamp(s * 0.92, 0, 100), clamp(l + 4.8, 11, 33));
        overrides.inverse = hslToHex(h, clamp(s * 0.9, 0, 100), clamp(l - 1.5, 4, 18));
      }
    }

    var accentHex = normalizeHex(c.accent);
    if (accentHex) {
      overrides.accent = accentHex;
      overrides.accentInk = isDark ? mixHex(accentHex, '#ffffff', 0.8) : mixHex(accentHex, '#000000', 0.8);
      overrides.accentSoft = mixHex(accentHex, canvasHex, isDark ? 0.24 : 0.18);
      overrides.accentGlow = rgbaFromHex(accentHex, isDark ? 22 : 18);
      overrides.action = isDark ? mixHex(accentHex, '#000000', 0.88) : mixHex(accentHex, '#000000', 0.92);
      overrides.actionHover = isDark ? accentHex : mixHex(accentHex, '#000000', 0.78);
      overrides.selected = rgbaFromHex(accentHex, isDark ? 15 : 12);
      overrides.marker = accentHex;
      overrides.quoteBar = accentHex;
      overrides.selection = rgbaFromHex(accentHex, isDark ? 26 : 19);
    }

    var inkHex = normalizeHex(c.ink);
    if (inkHex) {
      overrides.ink = inkHex;
      overrides.secondary = mixHex(inkHex, canvasHex, isDark ? 0.76 : 0.72);
      overrides.muted = mixHex(inkHex, canvasHex, isDark ? 0.56 : 0.54);
    }
    var secondaryHex = normalizeHex(c.secondary);
    if (secondaryHex) {
      overrides.secondary = secondaryHex;
      if (!inkHex) overrides.muted = mixHex(secondaryHex, canvasHex, 0.76);
    }

    var headingHex = normalizeHex(c.heading);
    if (headingHex) overrides.h2 = headingHex;
    var h1Hex = normalizeHex(c.h1);
    if (h1Hex) overrides.h1 = h1Hex;
    var h3Hex = normalizeHex(c.h3);
    if (h3Hex) overrides.h3 = h3Hex;

    var strongHex = normalizeHex(c.strong);
    if (strongHex) {
      overrides.strongInk = strongHex;
      overrides.strongMark = rgbaFromHex(strongHex, isDark ? 28 : 26);
    }

    var inlineCodeHex = normalizeHex(c.inlineCode);
    if (inlineCodeHex) {
      overrides.inlineInk = inlineCodeHex;
      overrides.inlineBorder = rgbaFromHex(inlineCodeHex, isDark ? 28 : 22);
      overrides.inlineBg = mixHex(inlineCodeHex, canvasHex, isDark ? 0.16 : 0.1);
    }
    var inlineBgHex = normalizeHex(c.inlineBg);
    if (inlineBgHex) overrides.inlineBg = inlineBgHex;

    var quoteBarHex = normalizeHex(c.quoteBar);
    if (quoteBarHex) overrides.quoteBar = quoteBarHex;
    var quoteBgHex = normalizeHex(c.quoteBg);
    if (quoteBgHex) overrides.quote = quoteBgHex;

    var selectionHex = normalizeHex(c.selection);
    if (selectionHex) overrides.selection = rgbaFromHex(selectionHex, isDark ? 34 : 26);

    var dataOverrides = {};
    var dataPosHex = normalizeHex(c.dataPos);
    if (dataPosHex) {
      var posBg = rgbaFromHex(dataPosHex, isDark ? 15 : 12);
      overrides.dataPosInk = dataPosHex;
      overrides.dataPosBg = posBg;
      dataOverrides.pos = { color: dataPosHex, bg: posBg };
    }
    var dataNegHex = normalizeHex(c.dataNeg);
    if (dataNegHex) {
      var negBg = rgbaFromHex(dataNegHex, isDark ? 15 : 12);
      overrides.dataNegInk = dataNegHex;
      overrides.dataNegBg = negBg;
      dataOverrides.neg = { color: dataNegHex, bg: negBg };
    }
    var dataNumHex = normalizeHex(c.dataNum);
    if (dataNumHex) {
      var numBg = rgbaFromHex(dataNumHex, isDark ? 14 : 11);
      overrides.dataNumInk = dataNumHex;
      overrides.dataNumBg = numBg;
      dataOverrides.num = { color: dataNumHex, bg: numBg };
    }
    var dataVerHex = normalizeHex(c.dataVer);
    if (dataVerHex) {
      var verBg = rgbaFromHex(dataVerHex, isDark ? 14 : 11);
      overrides.dataVerInk = dataVerHex;
      overrides.dataVerBg = verBg;
      dataOverrides.ver = { color: dataVerHex, bg: verBg };
    }

    var decls = [];
    var keys = Object.keys(overrides);
    for (var i = 0; i < keys.length; i++) {
      var cssVar = TOKEN_TO_CSS_VAR[keys[i]];
      if (cssVar) decls.push(cssVar + ': ' + overrides[keys[i]] + ';');
    }

    var blocks = [];
    if (decls.length) {
      blocks.push(
        ':root[data-cx-washi-clay-active][data-cx-washi-clay-active][data-cx-washi-clay-palette-' +
          palette +
          '][data-cx-washi-clay-' +
          scheme +
          '] {\n  ' +
          decls.join('\n  ') +
          '\n}'
      );
    }

    if (dataColoring) {
      var prefix = paletteKey(palette, scheme);
      for (var k = 0; k < METRIC_KINDS.length; k++) {
        var kind = METRIC_KINDS[k];
        if (dataOverrides[kind]) {
          blocks.push(
            '::highlight(wc-' +
              prefix +
              '-' +
              kind +
              ') { color: ' +
              dataOverrides[kind].color +
              '; background-color: ' +
              dataOverrides[kind].bg +
              '; }'
          );
        }
      }
    }

    if (!blocks.length) return '';
    return '@media (forced-colors: none) {\n' + blocks.join('\n') + '\n}';
  }

  var DATA_PATTERN = new RegExp(
    [
      '(?<ver>(?<![A-Za-z0-9_])v\\d+\\.\\d+(?:\\.\\d+)?(?:-[a-z0-9.]+)?(?![A-Za-z0-9_]))',
      '(?<pos>(?<![A-Za-z0-9_])\\+\\d+(?:,\\d{3})*(?:\\.\\d+)?(?:%|(?:ms|s|fps|KB|MB|GB|TB|px|x|倍)(?![A-Za-z0-9_]))?)',
      '(?<neg>(?<![A-Za-z0-9_\\-])\\-\\d+(?:,\\d{3})*(?:\\.\\d+)?(?:%|(?:ms|s|fps|KB|MB|GB|TB|px|x|倍)(?![A-Za-z0-9_])))',
      '(?<num>(?:[¥$€£]\\s?\\d+(?:,\\d{3})*(?:\\.\\d+)?|(?<![A-Za-z0-9_.])\\d+(?:,\\d{3})*(?:\\.\\d+)?%|(?<![A-Za-z0-9_.])\\d+(?:,\\d{3})*(?:\\.\\d+)?(?:ms|s|fps|KB|MB|GB|TB|kHz|GHz|px|rem)(?![A-Za-z0-9_])|(?<![A-Za-z0-9_.])\\d+(?:\\.\\d+)?x(?![A-Za-z0-9_])|(?<![\\d:])(?:[01]?\\d|2[0-3]):[0-5]\\d(?![\\d:])))',
    ].join('|'),
    'g'
  );

  var TABLE_NUM_PATTERN =
    /(?<![A-Za-z0-9_\-.+\/:])\b\d+(?:,\d{3})*(?:\.\d+)?\b(?![A-Za-z0-9_\-.%:])/g;

  var DESKTOP_EXCLUDE =
    'pre, code, script, style, textarea, input, select, button, [role="button"], [contenteditable="true"], h1, h2, h3, h4, h5, h6, nav[data-app-navigation-rail], [data-composer-surface-variant], [data-codexhost-settings-shell], time';

  function pick(list, value, fallback) {
    return typeof value === 'string' && list.indexOf(value) !== -1 ? value : fallback;
  }

  function readPrefs(raw) {
    var src = raw && typeof raw === 'object' ? raw : {};
    var rawCustom = src.custom && typeof src.custom === 'object' ? src.custom : {};
    return {
      palette: pick(PALETTES, src.palette, 'washi-clay'),
      mode: pick(MODES, src.mode, 'follow'),
      emphasis: pick(EMPHASIS_STYLES, src.emphasis, 'ink'),
      font: pick(FONT_PRESETS, src.font, 'mixed'),
      grain: pick(GRAIN_LEVELS, src.grain, 'fine'),
      dataColoring: typeof src.dataColoring === 'boolean' ? src.dataColoring : true,
      custom: {
        light: readSchemeCustom(rawCustom.light, 'light'),
        dark: readSchemeCustom(rawCustom.dark, 'dark'),
      },
    };
  }

  function resolveScheme(mode, hostScheme) {
    if (mode === 'native') return null;
    if (mode === 'light' || mode === 'dark') return mode;
    return hostScheme === 'dark' ? 'dark' : 'light';
  }

  function buildMarkers(prefs, scheme) {
    if (!scheme) return [];
    var list = [
      'active',
      scheme,
      'palette-' + prefs.palette,
      'em-' + prefs.emphasis,
      'font-' + prefs.font,
    ];
    if (prefs.grain !== 'off') list.push('grain-' + prefs.grain);
    if (prefs.dataColoring) list.push('data-on');
    if (prefs.custom && hasSchemeCustom(prefs.custom[scheme])) list.push('custom');
    return list;
  }

  function syncMarkers(activeSet, nextList, mark, unmark) {
    var nextSet = new Set(nextList);
    activeSet.forEach(function (name) {
      if (!nextSet.has(name)) {
        unmark(name);
        activeSet.delete(name);
      }
    });
    nextSet.forEach(function (name) {
      if (!activeSet.has(name)) {
        mark(name);
        activeSet.add(name);
      }
    });
  }

  function supportsHighlights() {
    return typeof CSS !== 'undefined' && 'highlights' in CSS && typeof Highlight !== 'undefined';
  }

  function clearHighlights() {
    if (!supportsHighlights()) return;
    for (var p = 0; p < ALL_PALETTE_PREFIXES.length; p++) {
      for (var k = 0; k < METRIC_KINDS.length; k++) {
        CSS.highlights.delete('wc-' + ALL_PALETTE_PREFIXES[p] + '-' + METRIC_KINDS[k]);
      }
    }
  }

  function dedupeRoots(nodeList) {
    var unique = [];
    for (var i = 0; i < nodeList.length; i++) {
      var el = nodeList[i];
      var contained = false;
      for (var j = 0; j < unique.length; j++) {
        if (unique[j] === el || unique[j].contains(el)) {
          contained = true;
          break;
        }
      }
      if (!contained) unique.push(el);
    }
    return unique;
  }

  function createDesktopHighlighter(doc) {
    var win = doc.defaultView || window;
    var enabled = false;
    var activePrefix = 'washi-light';
    var disposed = false;
    var timer = null;
    var rafId = null;
    var observer = null;

    function cancelPending() {
      if (timer !== null) {
        win.clearTimeout(timer);
        timer = null;
      }
      if (rafId !== null) {
        win.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function scanNow() {
      if (disposed || !enabled || !supportsHighlights()) return;
      var roots = dedupeRoots(
        doc.querySelectorAll(
          '[data-app-shell-main-surface] .prose, [data-app-shell-main-surface] .markdown, [data-app-shell-main-surface] [data-message-author-role="assistant"]'
        )
      );
      if (!roots.length) {
        roots = dedupeRoots(doc.querySelectorAll('[data-app-shell-main-surface]'));
      }
      clearHighlights();
      if (!roots.length) return;

      var buckets = { pos: [], neg: [], num: [], ver: [] };
      var scanned = 0;
      var totalRanges = 0;
      var maxNodes = 2400;
      var maxRanges = 900;

      for (var r = 0; r < roots.length; r++) {
        if (scanned >= maxNodes || totalRanges >= maxRanges) break;
        var walker = doc.createTreeWalker(roots[r], NodeFilter.SHOW_TEXT, {
          acceptNode: function (node) {
            var val = node.nodeValue;
            if (!val || !/\d/.test(val)) return NodeFilter.FILTER_REJECT;
            var parent = node.parentElement;
            if (!parent || parent.closest(DESKTOP_EXCLUDE)) return NodeFilter.FILTER_REJECT;
            return NodeFilter.FILTER_ACCEPT;
          },
        });

        var node;
        while ((node = walker.nextNode())) {
          if (++scanned > maxNodes || totalRanges >= maxRanges) break;
          var text = node.nodeValue;
          var covered = [];
          DATA_PATTERN.lastIndex = 0;
          var match;
          while ((match = DATA_PATTERN.exec(text)) !== null) {
            if (totalRanges >= maxRanges) break;
            var start = match.index;
            var end = start + match[0].length;
            var groups = match.groups || {};
            var key = groups.pos ? 'pos' : groups.neg ? 'neg' : groups.ver ? 'ver' : 'num';
            try {
              var range = doc.createRange();
              range.setStart(node, start);
              range.setEnd(node, end);
              buckets[key].push(range);
              covered.push([start, end]);
              totalRanges++;
            } catch (_) {
              // Ignore transiently detached nodes.
            }
          }

          if (totalRanges < maxRanges && node.parentElement && node.parentElement.closest('td')) {
            TABLE_NUM_PATTERN.lastIndex = 0;
            var m2;
            while ((m2 = TABLE_NUM_PATTERN.exec(text)) !== null) {
              if (totalRanges >= maxRanges) break;
              var s = m2.index;
              var e = s + m2[0].length;
              var overlap = false;
              for (var c = 0; c < covered.length; c++) {
                if (s < covered[c][1] && e > covered[c][0]) {
                  overlap = true;
                  break;
                }
              }
              if (overlap) continue;
              try {
                var tRange = doc.createRange();
                tRange.setStart(node, s);
                tRange.setEnd(node, e);
                buckets.num.push(tRange);
                totalRanges++;
              } catch (_) {
                // Ignore transiently detached nodes.
              }
            }
          }
        }
      }

      for (var i = 0; i < METRIC_KINDS.length; i++) {
        var kind = METRIC_KINDS[i];
        if (buckets[kind].length) {
          CSS.highlights.set('wc-' + activePrefix + '-' + kind, new Highlight(...buckets[kind]));
        }
      }
    }

    function schedule() {
      if (disposed || !enabled) return;
      if (timer !== null) win.clearTimeout(timer);
      timer = win.setTimeout(function () {
        timer = null;
        if (disposed || !enabled) return;
        rafId = win.requestAnimationFrame(function () {
          rafId = null;
          scanNow();
        });
      }, 150);
    }

    function configure(opts) {
      if (disposed) return;
      var flag = Boolean(opts && opts.enabled) && supportsHighlights();
      var nextPrefix = paletteKey(opts && opts.palette, opts && opts.scheme);
      var changed = flag !== enabled || nextPrefix !== activePrefix;
      activePrefix = nextPrefix;
      enabled = flag;

      if (!enabled) {
        cancelPending();
        if (observer) {
          observer.disconnect();
          observer = null;
        }
        clearHighlights();
        return;
      }
      if (changed) {
        if (!observer && doc.body) {
          observer = new MutationObserver(function (records) {
            for (var i = 0; i < records.length; i++) {
              var rec = records[i];
              if (rec.type === 'characterData' || rec.addedNodes.length || rec.removedNodes.length) {
                schedule();
                return;
              }
            }
          });
          observer.observe(doc.body, { childList: true, subtree: true, characterData: true });
        }
        cancelPending();
        schedule();
      }
    }

    function dispose() {
      if (disposed) return;
      disposed = true;
      enabled = false;
      cancelPending();
      if (observer) {
        observer.disconnect();
        observer = null;
      }
      clearHighlights();
    }

    return { configure: configure, dispose: dispose };
  }

  function detectDesktopScheme(html, darkMedia) {
    var attr = html.dataset ? html.dataset.theme : null;
    if (attr === 'dark' || attr === 'light') return attr;
    if (html.classList.contains('dark')) return 'dark';
    if (html.classList.contains('light')) return 'light';
    return darkMedia.matches ? 'dark' : 'light';
  }

  function activate(api) {
    if (api.signal.aborted) return function () {};

    var html = document.documentElement;
    var win = document.defaultView || window;
    var darkMedia = win.matchMedia('(prefers-color-scheme: dark)');
    var forcedMedia = win.matchMedia('(forced-colors: active)');
    var activeMarkers = new Set();
    var highlighter = createDesktopHighlighter(document);

    // Extension-owned <style> managed via api.dom.mount (no native element style mutation).
    var styleEl = null;
    var lastOverrideCss = '';

    function ensureStyleNode() {
      if (styleEl && styleEl.isConnected) return styleEl;
      if (!document.head) return null;
      try {
        var el = document.createElement('style');
        el.setAttribute('data-wc-custom-style', '');
        api.dom.mount(el, document.head, 'append');
        styleEl = el;
        return styleEl;
      } catch (_) {
        return null;
      }
    }

    function applyOverrideCss(css) {
      if (css === lastOverrideCss) return;
      lastOverrideCss = css;
      if (!css) {
        if (styleEl) styleEl.textContent = '';
        return;
      }
      var node = ensureStyleNode();
      if (node) node.textContent = css;
    }

    var prefs = null;
    var notified = false;
    var disposed = false;

    function update() {
      if (disposed || api.signal.aborted || !prefs) return;
      var scheme = forcedMedia.matches ? null : resolveScheme(prefs.mode, detectDesktopScheme(html, darkMedia));
      var markers = buildMarkers(prefs, scheme);
      syncMarkers(
        activeMarkers,
        markers,
        function (name) { api.dom.mark(html, name); },
        function (name) { api.dom.unmark(html, name); }
      );
      applyOverrideCss(buildDesktopOverrideCss(prefs.palette, scheme, prefs.custom, prefs.dataColoring));
      highlighter.configure({
        enabled: Boolean(scheme && prefs.dataColoring),
        palette: prefs.palette,
        scheme: scheme || 'light',
      });
    }

    function applyValues(values) {
      prefs = readPrefs(values);
      update();
    }

    function refreshFromStorage() {
      if (disposed || api.signal.aborted) return;
      api.storage.get().then(function (values) {
        if (!disposed && !api.signal.aborted) applyValues(values);
      }).catch(function () {});
    }

    var themeObserver = new MutationObserver(update);
    themeObserver.observe(html, { attributes: true, attributeFilter: ['data-theme', 'class'] });

    darkMedia.addEventListener('change', update);
    forcedMedia.addEventListener('change', update);
    win.addEventListener('focus', refreshFromStorage);

    var unsubscribeStorage = api.storage.onChange(function (values) {
      notified = true;
      applyValues(values);
    });

    api.storage.get().then(function (values) {
      if (!notified && !disposed && !api.signal.aborted) applyValues(values);
    }).catch(function () {
      if (!disposed && !api.signal.aborted) applyValues({});
    });

    function dispose() {
      if (disposed) return;
      disposed = true;
      themeObserver.disconnect();
      darkMedia.removeEventListener('change', update);
      forcedMedia.removeEventListener('change', update);
      win.removeEventListener('focus', refreshFromStorage);
      unsubscribeStorage();
      highlighter.dispose();
      if (styleEl) {
        styleEl.textContent = '';
        if (styleEl.parentNode) styleEl.parentNode.removeChild(styleEl);
        styleEl = null;
      }
      lastOverrideCss = '';
      api.signal.removeEventListener('abort', dispose);
      if (!api.signal.aborted) {
        activeMarkers.forEach(function (name) {
          try { api.dom.unmark(html, name); } catch (_) {}
        });
      }
      activeMarkers.clear();
    }

    api.signal.addEventListener('abort', dispose, { once: true });
    return dispose;
  }

  define({ activate: activate });
})();
