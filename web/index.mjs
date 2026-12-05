import { buildMarkers, readPrefs, resolveScheme } from '../shared/config.mjs';
import { createMetricHighlighter } from '../shared/highlighter.mjs';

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

  let prefs = null;
  let notified = false;
  let disposed = false;

  function detectHostScheme() {
    const isDark =
      (document.body && document.body.hasAttribute('data-ds-dark-theme')) ||
      (!html.hasAttribute('data-ds-theme-source') && darkMedia.matches);
    return isDark ? 'dark' : 'light';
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
