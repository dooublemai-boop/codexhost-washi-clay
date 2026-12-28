import { buildMarkers, readPrefs, resolveScheme } from '../shared/config.mjs';
import { createMetricHighlighter } from '../shared/highlighter.mjs';
import { buildOverrideCss } from '../shared/palette.mjs';

function syncMarkerSet(activeSet, nextList, mark, unmark) {
  const nextSet = new Set(nextList);
  for (const name of [...activeSet]) {
    if (!nextSet.has(name)) {
      unmark(name);
      activeSet.delete(name);
    }
  }
  for (const name of nextSet) {
    if (!activeSet.has(name)) {
      mark(name);
      activeSet.add(name);
    }
  }
}

export function activate(api) {
  if (api.signal.aborted) return;

  const html = document.documentElement;
  const body = document.body;
  const darkMedia = matchMedia('(prefers-color-scheme: dark)');
  const forcedMedia = matchMedia('(forced-colors: active)');
  const activeMarkers = new Set();
  const highlighter = createMetricHighlighter({
    doc: document,
    rootSelector: '[data-selection-answer], [data-step-process-content], [data-group-msg-seq]',
    fallbackSelector: '[data-chat-flow], [data-group-chat-page]',
  });

  // Extension-owned <style> inside an api.dom.mount container (auto-reclaimed on disable/unload).
  let styleMount = null;
  let styleEl = null;

  function ensureStyleNode() {
    if (styleEl && styleEl.isConnected) return styleEl;
    if (!document.body) return null;
    try {
      styleMount = api.dom.mount(document.body, 'append');
      if (!styleMount) return null;
      styleMount.container.setAttribute('aria-hidden', 'true');
      styleMount.container.style.display = 'none';
      styleEl = document.createElement('style');
      styleEl.setAttribute('data-wc-custom-style', '');
      styleMount.container.append(styleEl);
      return styleEl;
    } catch {
      return null;
    }
  }

  let prefs = null;
  let notified = false;
  let disposed = false;
  let lastOverrideCss = '';

  function detectHostScheme() {
    const isDark =
      (document.body && document.body.hasAttribute('data-ds-dark-theme')) ||
      (!html.hasAttribute('data-ds-theme-source') && darkMedia.matches);
    return isDark ? 'dark' : 'light';
  }

  function applyOverrideCss(css) {
    if (css === lastOverrideCss) return;
    lastOverrideCss = css;
    if (!css) {
      if (styleEl) styleEl.textContent = '';
      return;
    }
    const node = ensureStyleNode();
    if (node) node.textContent = css;
  }

  function update() {
    if (disposed || api.signal.aborted || !prefs) return;
    const scheme = forcedMedia.matches ? null : resolveScheme(prefs.mode, detectHostScheme());
    const markers = buildMarkers(prefs, scheme);
    syncMarkerSet(
      activeMarkers,
      markers,
      (name) => api.dom.mark(html, name),
      (name) => api.dom.unmark(html, name),
    );
    applyOverrideCss(
      buildOverrideCss({
        target: 'web',
        palette: prefs.palette,
        scheme,
        custom: prefs.custom,
        dataColoring: prefs.dataColoring,
      }),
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

  const hostObserver = new MutationObserver(update);
  if (body) hostObserver.observe(body, { attributes: true, attributeFilter: ['data-ds-dark-theme'] });
  hostObserver.observe(html, { attributes: true, attributeFilter: ['data-ds-theme-source'] });

  darkMedia.addEventListener('change', update);
  forcedMedia.addEventListener('change', update);

  const unsubscribeStorage = api.storage.onChange((values) => {
    notified = true;
    applyValues(values);
  });

  void api.storage
    .get()
    .then((values) => {
      if (!notified) applyValues(values);
    })
    .catch((error) => {
      if (!disposed && !api.signal.aborted) {
        console.warn('[washi-clay] Could not read preferences; using defaults.', error);
        applyValues({});
      }
    });

  function dispose() {
    if (disposed) return;
    disposed = true;
    hostObserver.disconnect();
    darkMedia.removeEventListener('change', update);
    forcedMedia.removeEventListener('change', update);
    unsubscribeStorage();
    highlighter.dispose();
    if (styleEl) styleEl.textContent = '';
    if (styleMount) {
      try {
        styleMount.dispose();
      } catch {
        // Host reclaims mounts on abort.
      }
      styleMount = null;
    }
    styleEl = null;
    lastOverrideCss = '';
    api.signal.removeEventListener('abort', dispose);
    if (!api.signal.aborted) {
      for (const name of [...activeMarkers]) {
        try {
          api.dom.unmark(html, name);
        } catch {
          // Host cleans up marks on abort.
        }
      }
    }
    activeMarkers.clear();
  }

  api.signal.addEventListener('abort', dispose, { once: true });
  return dispose;
}
