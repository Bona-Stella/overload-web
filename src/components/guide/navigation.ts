export {};

const dialog = document.querySelector<HTMLDialogElement>('.guide-dialog')!;
const back = dialog.querySelector<HTMLButtonElement>('.back')!;
const close = dialog.querySelector<HTMLButtonElement>('.close')!;
const container = dialog.querySelector<HTMLElement>('.panels')!;
const library = document.querySelector<HTMLElement>('.library')!;
const panels = [...library.querySelectorAll<HTMLElement>(':scope > section')];
const positions = new Map<number, { link: HTMLAnchorElement; top: number }>();

// With no script the same sections remain ordinary in-page anchor destinations.
container.append(...panels);
library.hidden = true;
for (const panel of panels) {
  panel.querySelector('h2')!.id ||= panel.id + '-title';
}

function destination(hash: string) {
  const target = document.getElementById(hash.slice(1));
  return panels.find(panel => panel === target || panel.contains(target));
}

let depth = history.state?.guideDepth ?? 0;
let closing = false;

function render() {
  const previous = depth;
  depth = history.state?.guideDepth ?? 0;
  if (closing) {
    closing = false;
    if (destination(location.hash)) history.replaceState(history.state, '', location.pathname + location.search);
  }
  const current = destination(location.hash);
  // A history traversal may recreate this document after visiting an article.
  const saved = depth < previous ? positions.get(depth) : undefined;
  const returnFocus = (root: ParentNode) => {
    if (depth >= previous) return;
    const href = history.state?.guideOpener;
    return saved?.link ?? [...root.querySelectorAll<HTMLAnchorElement>('a[href]')]
      .find(link => link.getAttribute('href') === href && link.getClientRects().length);
  };
  if (!current) {
    dialog.close();
    returnFocus(document)?.focus({ preventScroll: true });
    return;
  }
  for (const panel of panels) panel.hidden = panel !== current;
  container.querySelector('[aria-current]')?.removeAttribute('aria-current');
  const topic = document.getElementById(location.hash.slice(1));
  if (topic !== current) topic?.setAttribute('aria-current', 'true');
  back.hidden = !depth;
  dialog.setAttribute('aria-labelledby', current.querySelector('h2')!.id);
  if (!dialog.open) dialog.showModal();

  dialog.scrollTop = saved?.top ?? history.state?.panelTop ?? 0;
  (returnFocus(current) ?? dialog).focus({ preventScroll: true });
  if (topic !== current) topic?.scrollIntoView({ block: 'nearest' });
}

document.addEventListener('click', event => {
  const link = event.target instanceof Element ? event.target.closest('a') : null;
  if (!link || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey ||
      event.shiftKey || event.altKey || link.origin !== location.origin ||
      link.pathname !== location.pathname || !destination(link.hash)) return;
  event.preventDefault();
  positions.set(depth, { link, top: dialog.scrollTop });
  history.replaceState({
    ...history.state,
    panelTop: dialog.scrollTop,
    guideOpener: link.getAttribute('href'),
  }, '');
  history.pushState({
    ...history.state, guideDepth: depth + 1, panelTop: 0, guideOpener: undefined,
  }, '', link.hash);
  render();
});

function dismiss() {
  closing = true;
  if (depth) history.go(-depth);
  else render();
}
back.addEventListener('click', () => history.back());
close.addEventListener('click', dismiss);
dialog.addEventListener('cancel', event => {
  event.preventDefault();
  dismiss();
});
dialog.addEventListener('click', event => {
  if (event.target === dialog) dismiss();
});
// On history traversal the browser may move focus to the fragment after popstate.
// Restore the previous row once that default navigation has finished.
window.addEventListener('hashchange', render);
// A direct fragment navigation can clear the dialog's initial focus after pageshow.
window.addEventListener('pageshow', () => {
  if (!dialog.open) return;
  requestAnimationFrame(() => {
    if (dialog.open && document.activeElement === document.body) dialog.focus({ preventScroll: true });
  });
});
window.addEventListener('pagehide', () => {
  if (dialog.open) history.replaceState({ ...history.state, panelTop: dialog.scrollTop }, '');
});
render();
