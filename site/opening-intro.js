/* Opening chronicle. Preferences stay on this browser; no account data is sent. */
(() => {
  'use strict';
  const HIDDEN_KEY = 'fenumion-opening-hidden-v1';
  const SESSION_KEY = 'fenumion-opening-seen-v1';
  const MAX_OPEN_MS = 305000; // Child completion normally dismisses at five minutes.
  const read = (store, key) => { try { return window[store].getItem(key) === '1'; } catch { return false; } };
  const write = (store, key, value) => { try { value ? window[store].setItem(key, '1') : window[store].removeItem(key); return true; } catch { return false; } };
  const dialog = document.createElement('dialog');
  dialog.className = 'opening-intro';
  dialog.setAttribute('aria-label', 'The opening chronicle of Fenumion');
  dialog.innerHTML = `<iframe title="Fenumion opening chronicle" allow="autoplay; fullscreen" allowfullscreen></iframe>
    <button class="opening-intro-skip" type="button">Skip intro</button>
    <div class="opening-intro-preference"><label><input type="checkbox"> Don’t show again</label><span role="status"></span></div>`;
  document.body.append(dialog);
  const frame = dialog.querySelector('iframe');
  const skip = dialog.querySelector('button');
  const remember = dialog.querySelector('input');
  const status = dialog.querySelector('[role="status"]');
  let previousFocus = null, priorMusic = null, wasPlaying = false, closeTimer = null;
  function open() {
    if (dialog.open) return;
    clearTimeout(closeTimer);
    previousFocus = document.activeElement;
    priorMusic = document.getElementById('music-audio');
    wasPlaying = !!priorMusic && !priorMusic.paused;
    priorMusic?.pause();
    remember.checked = read('localStorage', HIDDEN_KEY);
    status.textContent = '';
    frame.src = 'opening-crawl.html?v=4&embed=1';
    dialog.showModal();
    document.documentElement.classList.add('opening-intro-active');
    skip.focus();
    closeTimer = setTimeout(close, MAX_OPEN_MS);
  }
  function close() {
    clearTimeout(closeTimer);
    closeTimer = null;
    if (!dialog.open) return;
    frame.contentWindow?.postMessage({ type: 'fenumion-intro-stop' }, location.origin);
    frame.removeAttribute('src');
    dialog.close();
    document.documentElement.classList.remove('opening-intro-active');
    write('sessionStorage', SESSION_KEY, true);
    if (wasPlaying && priorMusic) priorMusic.play().catch(() => {});
    if (previousFocus?.isConnected && previousFocus !== document.body) previousFocus.focus();
    else document.getElementById('article')?.focus({ preventScroll: true });
  }
  skip.addEventListener('click', close);
  dialog.addEventListener('cancel', event => { event.preventDefault(); close(); });
  remember.addEventListener('change', () => {
    status.textContent = write('localStorage', HIDDEN_KEY, remember.checked)
      ? (remember.checked ? 'Saved on this browser.' : 'The intro will return on a future visit.')
      : 'This browser cannot save the preference.';
  });
  window.addEventListener('message', event => {
    if (event.origin !== location.origin || event.source !== frame.contentWindow || !dialog.open) return;
    if (event.data?.type === 'fenumion-intro-ended') close();
    if (event.data?.type === 'fenumion-intro-manual') { clearTimeout(closeTimer); closeTimer=null; }
    if (event.data?.type === 'fenumion-intro-playing') {
      const remaining=Number(event.data.remainingMs);
      if (Number.isFinite(remaining)) { clearTimeout(closeTimer);closeTimer=setTimeout(close,Math.max(0,Math.min(300000,remaining))+5000); }
    }
  });
  document.addEventListener('play', event => {
    if (dialog.open && event.target instanceof HTMLMediaElement) event.target.pause();
  }, true);
  const replay = document.createElement('button');
  replay.type = 'button';
  replay.className = 'opening-intro-replay';
  replay.title = 'Watch the opening chronicle';
  replay.textContent = 'Watch the opening chronicle';
  replay.addEventListener('click', open);
  document.querySelector('.sidebar')?.append(replay);
  const home = !location.hash;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (home && !reducedMotion && !read('localStorage', HIDDEN_KEY) && !read('sessionStorage', SESSION_KEY)) open();
})();
