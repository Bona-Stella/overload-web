import { createPlayback } from './playback';

export function setupFeatures(root: HTMLElement) {
  const tabs = [...root.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const panels = [...root.querySelectorAll<HTMLElement>('.panel')];
  const gallery = root.querySelector<HTMLElement>('.panels')!;
  const playback = createPlayback(panels);
  let active = -1;

  function select(index: number, focus = false) {
    const next = (index + tabs.length) % tabs.length;
    if (next === active) return;
    if (active !== -1) {
      gallery.setAttribute('data-changed', '');
      history.replaceState({ ...history.state, homeFeature: tabs[next].id, homePlayback: null }, '');
    }
    active = next;
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === active));
      tab.tabIndex = i === active ? 0 : -1;
      panels[i].inert = i !== active;
    });
    playback.select(active);
    if (focus) tabs[active].focus({ preventScroll: true });
  }

  // Restore the selected feature before painting a recreated history entry.
  select(Math.max(0, tabs.findIndex(tab => tab.id === history.state?.homeFeature)));

  tabs.forEach((tab, i) => {
    tab.disabled = false;
    panels[i].setAttribute('role', 'tabpanel');
    // A touch browser can suppress the first click immediately after a swipe.
    tab.addEventListener('pointerup', event => {
      if (event.pointerType === 'touch' && event.isPrimary &&
          tab.contains(document.elementFromPoint(event.clientX, event.clientY))) select(i);
    });
    tab.addEventListener('click', () => { if (active !== i) select(i); });
    tab.addEventListener('keydown', event => {
      const keys: Record<string, number> = {
        ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: tabs.length - 1,
      };
      if (!Object.hasOwn(keys, event.key)) return;
      event.preventDefault();
      select(keys[event.key], true);
    });
  });

  // Let the browser own vertical scrolling and multi-touch page zoom.
  let start: PointerEvent | null = null;
  gallery.addEventListener('pointerdown', event => {
    start = event.isPrimary && event.button === 0 ? event : null;
  });
  gallery.addEventListener('pointercancel', () => { start = null; });
  gallery.addEventListener('pointerup', event => {
    if (!start || start.pointerId !== event.pointerId) return;
    const dx = event.clientX - start.clientX;
    const dy = event.clientY - start.clientY;
    start = null;
    if (Math.abs(dx) > Math.max(42, Math.abs(dy) * 1.5)) select(active + (dx < 0 ? 1 : -1));
  });
}
