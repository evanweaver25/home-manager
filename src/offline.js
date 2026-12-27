/* Offline copy and updates, the same way as Pocket Bowl and Wardrobe studio.
   A new version downloads whole in the background and waits. It takes over when Update now is tapped,
   or the next time the app is opened after being fully closed. */
export const VERSION = '__VERSION__';
let reg = null, switching = false;
export function takeOver() { if (!reg?.waiting) return location.reload(); switching = true; reg.waiting.postMessage('take over'); }
export async function start(tell) {
  const sw = navigator.serviceWorker, say = appSay => tell({ appSay }), offer = () => tell({ upReady: true, appSay: 'A new version is ready.' });
  if (!sw) return say('This browser has no offline mode.');
  say(sw.controller ? 'Ready offline.' : 'Saving for offline…');
  sw.addEventListener('controllerchange', () => switching && location.reload());
  const follow = w => {
    if (!w) return; const first = !sw.controller;
    w.addEventListener('statechange', () => {
      if (w.state === 'installed' && !first) offer();
      if (w.state === 'activated' && first) say('Ready offline.');
      if (w.state === 'redundant' && first) say('The offline copy did not finish. Reopen with a signal.');
    });
  };
  try { reg = await sw.register('sw.js', { updateViaCache: 'none' }); }
  catch { if (!sw.controller) say('The offline copy did not finish. Reopen with a signal.'); return; }
  if (!reg) return;
  reg.addEventListener('updatefound', () => follow(reg.installing));
  if (reg.waiting && sw.controller) offer(); else if (reg.installing) follow(reg.installing); else if (reg.active) say('Ready offline.');
  document.addEventListener('visibilitychange', () => { if (!document.hidden) reg.update().catch(() => {}); });
}
