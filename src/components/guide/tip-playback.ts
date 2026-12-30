type Ease = (start: number, duration: number) => number;
type Render = (scene: HTMLElement, elapsed: number, ease: Ease) => { phase: string; label: string };

export function playTip(id: string, end: number, render: Render) {
  document.querySelectorAll<HTMLElement>(`[data-demo="${id}"]`).forEach(demo => {
    setupPlayback(demo, end, render);
  });
}

function setupPlayback(demo: HTMLElement, end: number, render: Render) {
  const scene = demo.querySelector<HTMLElement>('[role="img"]')!;
  const status = demo.querySelector<HTMLElement>('.status')!;
  const text = status.querySelector('span')!;
  // Library moves sections into the dialog at startup, so keep the section itself.
  const slide = demo.closest('.feature');
  const inline = demo.hasAttribute('data-inline');
  // A late module must not replace a static result that is already visible.
  if (inline && !demo.hasAttribute('data-starting')) return;
  const panel = demo.closest('section')!;
  const button = demo.querySelector('button')!;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const dialog = document.querySelector<HTMLDialogElement>('.guide-dialog')!;
  let visible = false;
  let paused = false;
  let frame = 0;
  let elapsed = 0;
  let origin = 0;

  function ease(start: number, duration: number) {
    const t = Math.max(0, Math.min(1, (elapsed - start) / duration));
    return t * t * (3 - 2 * t);
  }

  function draw() {
    const { phase, label } = render(scene, elapsed, ease);
    if (scene.dataset.phase !== phase) scene.dataset.phase = status.dataset.phase = phase;
    if (text.textContent !== label) text.textContent = label;
  }

  function tick(now: number) {
    elapsed = Math.min(end, Math.max(0, now - origin));
    draw();
    if (elapsed < end) frame = requestAnimationFrame(tick);
    else sync();
  }

  function sync() {
    cancelAnimationFrame(frame);
    frame = 0;
    // Freeze the outgoing frame and hold the incoming demo until the slide settles.
    if (slide?.hasAttribute('data-moving')) return;
    const selected = slide ? slide.getAttribute('aria-hidden') === 'false' : inline || (dialog.open && !panel.hidden);
    if (!selected || reduced.matches) {
      elapsed = reduced.matches ? end : 0;
      paused = false;
    }
    draw();
    // Opening a dialog suspends the background demo without resetting its clock.
    const covered = ((slide || inline) && dialog.open) || document.documentElement.dataset.font === 'pending';
    if (selected && !covered && visible && !document.hidden && !paused && elapsed < end) {
      origin = performance.now() - elapsed;
      frame = requestAnimationFrame(tick);
    }
    button.hidden = reduced.matches;
    const mode = elapsed === end ? 'again' : paused ? 'play' : 'pause';
    const label = { again: '다시 보기', play: '이어서 재생', pause: '일시 정지' }[mode];
    button.dataset.mode = mode;
    button.setAttribute('aria-label', button.dataset.name + ' 시연 ' + label);
  }

  button.addEventListener('click', () => {
    if (elapsed === end) elapsed = 0;
    else paused = !paused;
    sync();
  });
  new IntersectionObserver(entries => {
    visible = entries[entries.length - 1].intersectionRatio >= .45;
    sync();
  }, { threshold: .45 }).observe(demo);
  const observer = new MutationObserver(sync);
  if (!inline) observer.observe(slide ?? panel, { attributeFilter: slide ? ['aria-hidden', 'data-moving'] : ['hidden'] });
  observer.observe(dialog, { attributeFilter: ['open'] });
  document.addEventListener('fontsettled', sync, { once: true });
  document.addEventListener('visibilitychange', sync);
  window.addEventListener('pageshow', sync);
  reduced.addEventListener('change', sync);
  sync();
  if (inline) demo.removeAttribute('data-starting');
}
