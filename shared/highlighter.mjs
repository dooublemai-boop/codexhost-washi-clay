const ALL_PALETTE_PREFIXES = [
  'washi-light',
  'washi-dark',
  'folio-light',
  'folio-dark',
  'celadon-light',
  'celadon-dark',
];
const METRIC_KINDS = ['pos', 'neg', 'num', 'ver'];

function paletteKey(palette, scheme) {
  const p =
    palette === 'atelier-folio'
      ? 'folio'
      : palette === 'ink-celadon'
        ? 'celadon'
        : 'washi';
  const s = scheme === 'dark' ? 'dark' : 'light';
  return `${p}-${s}`;
}

const DATA_PATTERN = new RegExp(
  [
    // 1. Version numbers: v1.0.15, v2.4.0-rc.1
    '(?<ver>(?<![A-Za-z0-9_])v\\d+\\.\\d+(?:\\.\\d+)?(?:-[a-z0-9.]+)?(?![A-Za-z0-9_]))',
    // 2. Positive delta: +18.5%, +42ms, +1.8x, +120
    '(?<pos>(?<![A-Za-z0-9_])\\+\\d+(?:,\\d{3})*(?:\\.\\d+)?(?:%|(?:ms|s|fps|KB|MB|GB|TB|px|x|倍)(?![A-Za-z0-9_]))?)',
    // 3. Negative delta: -66.3%, -14.2MB, -8ms
    '(?<neg>(?<![A-Za-z0-9_\\-])\\-\\d+(?:,\\d{3})*(?:\\.\\d+)?(?:%|(?:ms|s|fps|KB|MB|GB|TB|px|x|倍)(?![A-Za-z0-9_])))',
    // 4. Currency / Percentage / Technical Units / Multipliers / HH:MM timestamps
    '(?<num>(?:[¥$€£]\\s?\\d+(?:,\\d{3})*(?:\\.\\d+)?|(?<![A-Za-z0-9_.])\\d+(?:,\\d{3})*(?:\\.\\d+)?%|(?<![A-Za-z0-9_.])\\d+(?:,\\d{3})*(?:\\.\\d+)?(?:ms|s|fps|KB|MB|GB|TB|kHz|GHz|px|rem)(?![A-Za-z0-9_])|(?<![A-Za-z0-9_.])\\d+(?:\\.\\d+)?x(?![A-Za-z0-9_])|(?<![\\d:])(?:[01]?\\d|2[0-3]):[0-5]\\d(?![\\d:])))',
  ].join('|'),
  'g',
);

const TABLE_NUM_PATTERN =
  /(?<![A-Za-z0-9_\-.+\/:])\b\d+(?:,\d{3})*(?:\.\d+)?\b(?![A-Za-z0-9_\-.%:])/g;

const DEFAULT_EXCLUDE =
  'pre, code, script, style, textarea, input, select, button, [role="button"], [contenteditable="true"], h1, h2, h3, h4, h5, h6, [data-diff], [data-code-block-banner], [data-composer-card], [data-cx-region="sidebar"], [data-cx-region="topbar"], [data-group-member-pill], time, [data-clock]';

export function supportsMetricHighlights() {
  return typeof CSS !== 'undefined' && 'highlights' in CSS && typeof Highlight !== 'undefined';
}

export function clearMetricHighlights() {
  if (!supportsMetricHighlights()) return;
  for (const prefix of ALL_PALETTE_PREFIXES) {
    for (const kind of METRIC_KINDS) {
      CSS.highlights.delete(`wc-${prefix}-${kind}`);
    }
  }
}

function dedupeRoots(elements) {
  const unique = [];
  for (const el of elements) {
    if (!unique.some((other) => other === el || other.contains(el))) {
      unique.push(el);
    }
  }
  return unique;
}

export function createMetricHighlighter({
  doc = document,
  rootSelector = '[data-selection-answer], [data-step-process-content], [data-group-msg-seq]',
  fallbackSelector = '[data-chat-flow], [data-group-chat-page]',
  excludeSelector = DEFAULT_EXCLUDE,
  maxTextNodes = 2400,
  maxRanges = 900,
  debounceMs = 140,
} = {}) {
  const win = doc.defaultView || window;
  let enabled = false;
  let activePrefix = 'washi-light';
  let disposed = false;
  let timer = null;
  let rafId = null;
  let observer = null;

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
    if (disposed || !enabled || !supportsMetricHighlights()) return;
    let roots = dedupeRoots([...doc.querySelectorAll(rootSelector)]);
    if (roots.length === 0 && fallbackSelector) {
      roots = dedupeRoots([...doc.querySelectorAll(fallbackSelector)]);
    }

    clearMetricHighlights();
    if (roots.length === 0) return;

    const buckets = { pos: [], neg: [], num: [], ver: [] };
    let scannedNodes = 0;
    let totalRanges = 0;

    for (const root of roots) {
      if (scannedNodes >= maxTextNodes || totalRanges >= maxRanges) break;
      const walker = doc.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          const value = node.nodeValue;
          if (!value || !/\d/.test(value)) return NodeFilter.FILTER_REJECT;
          const parent = node.parentElement;
          if (!parent || parent.closest(excludeSelector)) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        },
      });

      let node;
      while ((node = walker.nextNode())) {
        if (++scannedNodes > maxTextNodes || totalRanges >= maxRanges) break;
        const text = node.nodeValue;
        const covered = [];
        DATA_PATTERN.lastIndex = 0;
        let match;
        while ((match = DATA_PATTERN.exec(text)) !== null) {
          if (totalRanges >= maxRanges) break;
          const start = match.index;
          const end = start + match[0].length;
          const groups = match.groups || {};
          const key = groups.pos ? 'pos' : groups.neg ? 'neg' : groups.ver ? 'ver' : 'num';
          try {
            const range = doc.createRange();
            range.setStart(node, start);
            range.setEnd(node, end);
            buckets[key].push(range);
            covered.push([start, end]);
            totalRanges++;
          } catch {
            // Skip detached or transiently mutated text nodes.
          }
        }

        if (totalRanges < maxRanges && node.parentElement && node.parentElement.closest('td')) {
          TABLE_NUM_PATTERN.lastIndex = 0;
          let m2;
          while ((m2 = TABLE_NUM_PATTERN.exec(text)) !== null) {
            if (totalRanges >= maxRanges) break;
            const s = m2.index;
            const e = s + m2[0].length;
            if (covered.some(([cs, ce]) => s < ce && e > cs)) continue;
            try {
              const range = doc.createRange();
              range.setStart(node, s);
              range.setEnd(node, e);
              buckets.num.push(range);
              totalRanges++;
            } catch {
              // Ignore transient range failures.
            }
          }
        }
      }
    }

    for (const kind of METRIC_KINDS) {
      const ranges = buckets[kind];
      if (ranges.length > 0) {
        CSS.highlights.set(`wc-${activePrefix}-${kind}`, new Highlight(...ranges));
      }
    }
  }

  function scheduleScan() {
    if (disposed || !enabled) return;
    if (timer !== null) win.clearTimeout(timer);
    timer = win.setTimeout(() => {
      timer = null;
      if (disposed || !enabled) return;
      rafId = win.requestAnimationFrame(() => {
        rafId = null;
        scanNow();
      });
    }, debounceMs);
  }

  function startObserver() {
    if (observer || !doc.body) return;
    observer = new MutationObserver((records) => {
      for (const record of records) {
        if (record.type === 'characterData' || record.addedNodes.length || record.removedNodes.length) {
          scheduleScan();
          return;
        }
      }
    });
    observer.observe(doc.body, { childList: true, subtree: true, characterData: true });
  }

  function stopObserver() {
    if (observer) {
      observer.disconnect();
      observer = null;
    }
  }

  function configure({ enabled: nextEnabled, palette, scheme }) {
    if (disposed) return;
    const flag = Boolean(nextEnabled) && supportsMetricHighlights();
    const nextPrefix = paletteKey(palette, scheme);
    const changed = flag !== enabled || nextPrefix !== activePrefix;
    activePrefix = nextPrefix;
    enabled = flag;

    if (!enabled) {
      cancelPending();
      stopObserver();
      clearMetricHighlights();
      return;
    }
    if (changed) {
      startObserver();
      cancelPending();
      scheduleScan();
    }
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    enabled = false;
    cancelPending();
    stopObserver();
    clearMetricHighlights();
  }

  return { configure, refresh: scheduleScan, dispose };
}
