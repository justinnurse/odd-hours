// Optional integration for a games page on the same origin. The existing
// Play link opens Dan full-window using that click for Web Audio. No new
// controls, splash pages or site-wide audio settings.
(() => {
  const src = document.currentScript.src;
  if (!src) return;
  const game = new URL('index.html', src);
  if (game.origin !== location.origin || !/^https?:$/.test(location.protocol)) return;
  let active;
  function close() {
    if (!active) return;
    const { frame, context, link, overflow } = active;
    active = undefined;
    frame.remove();
    context.close().catch(() => {});
    document.documentElement.style.overflow = overflow;
    link.focus({ preventScroll: true });
  }
  document.addEventListener('click', (event) => {
    if (
      active ||
      event.defaultPrevented ||
      event.button ||
      event.metaKey ||
      event.ctrlKey ||
      event.altKey ||
      event.shiftKey
    )
      return;
    const link = event.target.closest?.('a[href]');
    if (!link || link.hasAttribute('download')) return;
    const url = new URL(link.href);
    if (url.origin !== game.origin || ![game.pathname, new URL('.', game).pathname].includes(url.pathname)) return;
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    let context;
    try {
      context = new Audio({ latencyHint: 'interactive' });
      context.resume().catch(() => {});
      // The back button returns to the same card and scroll position.
      history.pushState({ ...history.state, oddHoursGame: 'dan' }, '', url.href);
    } catch {
      context?.close().catch(() => {});
      return;
    }
    event.preventDefault();
    const frame = document.createElement('iframe');
    frame.title = 'Dapper Dan Doesn’t Want to Get Bullied Again';
    frame.allow = 'autoplay; fullscreen';
    frame.dapperDanAudio = context;
    frame.style.cssText =
      'position:fixed;inset:0;width:100%;height:100%;background:#ffcc55;display:block;border:0;z-index:2147483647';
    frame.src = url.href;
    active = { frame, context, link, overflow: document.documentElement.style.overflow };
    document.documentElement.style.overflow = 'hidden';
    frame.addEventListener('load', () => frame.focus(), { once: true });
    document.body.append(frame);
  });
  addEventListener('popstate', () => {
    if (active) close();
    else if (history.state?.oddHoursGame === 'dan') location.reload();
  });
  addEventListener('pagehide', close);
})();
