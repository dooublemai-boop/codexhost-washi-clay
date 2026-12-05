(function () {
  'use strict';

  var PALETTES = ['washi-clay', 'atelier-folio', 'ink-celadon'];
  var MODES = ['follow', 'light', 'dark', 'native'];
  var EMPHASIS_STYLES = ['ink', 'marker', 'classic'];
  var FONT_PRESETS = ['mixed', 'sans', 'serif'];
  var GRAIN_LEVELS = ['off', 'fine', 'rich', 'heavy'];

  var ALL_PALETTE_PREFIXES = [
    'washi-light',
    'washi-dark',
    'folio-light',
    'folio-dark',
    'celadon-light',
    'celadon-dark',
  ];
  var METRIC_KINDS = ['pos', 'neg', 'num', 'ver'];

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
    return {
      palette: pick(PALETTES, src.palette, 'washi-clay'),
      mode: pick(MODES, src.mode, 'follow'),
      emphasis: pick(EMPHASIS_STYLES, src.emphasis, 'ink'),
      font: pick(FONT_PRESETS, src.font, 'mixed'),
      grain: pick(GRAIN_LEVELS, src.grain, 'fine'),
      dataColoring: typeof src.dataColoring === 'boolean' ? src.dataColoring : true,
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
