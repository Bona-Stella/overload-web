import { bench, clock, incline, points, repRange, schedules, weekdays, workout } from './demo';

const smooth = (t: number) => t*t*(3 - 2*t);

function makeScene(panel: HTMLElement) {
  const get = (selector: string) => panel.querySelector<HTMLElement>(selector)!;
  const stage = get('.stage');
  const label = get('.playback span');
  const text = (selector: string, value: string | number) => { get(selector).textContent = String(value); };

  const visits = [
    { at: 0, week: 0, day: 0 }, { at: 1650, week: 0, day: 1 }, { at: 3350, week: 0, day: 2 },
    { at: 5350, week: 1, day: 0 }, { at: 7700, week: 2, day: 0 },
  ];
  const resultsAt = [1080, 2750, 4500];
  function routine(ms: number) {
    const { at, week, day } = visits.findLast(v => v.at <= ms)!;
    const key = schedules[week].days[day].plan;
    const current = get('[data-week][data-selected]');
    const changingWeek = current.dataset.week !== String(week);
    const rotate = changingWeek && week > 0 && panel.dataset.state === 'running';
    const swap = (el: HTMLElement, show: boolean, slide: boolean) => {
      el.toggleAttribute('data-leaving', slide && el.hasAttribute('data-selected') && !show);
      el.toggleAttribute('data-arriving', slide && show);
      el.toggleAttribute('data-selected', show);
    };

    if (changingWeek || ms === 0) {
      get('.routine').toggleAttribute('data-rotating', rotate);
      panel.querySelectorAll<HTMLElement>('[data-week]').forEach((el, i) => swap(el, i === week, rotate));
    }
    const active = get('[data-week][data-selected]');
    active.querySelectorAll('[data-day]').forEach((cell, i) => {
      cell.toggleAttribute('data-selected', day === i);
      cell.toggleAttribute('data-marked', week === 0 && ms >= resultsAt[i]);
    });
    if (get('[data-plan][data-selected]').dataset.plan !== key || ms === 0) {
      panel.querySelectorAll<HTMLElement>('[data-plan]').forEach(el => {
        swap(el, el.dataset.plan === key, at > 0 && panel.dataset.state === 'running');
      });
    }
    text('[data-plan][data-selected] [data-weekday]', weekdays[day] + '요일');
  }

  // Each press precedes its result on the same pausable timeline as the set clock.
  const secondDone = 3000, restEnd = 6500, thirdInput = 8000, thirdDone = 9500, move = 12000;
  const presses = [secondDone, restEnd, thirdDone, move];
  const pressDuration = 360;
  const end = move + 2000;
  const secondsUntil = (start: number, stop: number) =>
    Array.from({ length: Math.floor((stop - start) / 1000) }, (_, i) => start + (i + 1) * 1000);
  function sets(ms: number) {
    const next = ms >= move;
    const item = next ? incline : bench;
    const done = next ? 0 : ms >= thirdDone ? bench.sets : ms >= secondDone ? 2 : 1;
    const resting = ms >= secondDone && ms < restEnd;
    const complete = done === bench.sets;
    const third = ms >= restEnd;
    const current = [
      workout.first, workout.reps[ms < 850 ? 0 : ms < 1650 ? 1 : 2],
      workout.third[ms < thirdInput ? 0 : 1],
    ];
    const card = get('.workout');
    card.toggleAttribute('data-ready', next);
    card.toggleAttribute('data-rest', resting);
    card.toggleAttribute('data-press', presses.some(at => ms >= at - pressDuration && ms < at));
    card.style.setProperty('--position', next ? '2' : '1');
    text('[data-position]', next ? 2 : 1);
    text('[data-elapsed]', clock(workout.elapsed + Math.floor(ms / 1000)));
    text('[data-phase]', next ? '종목 준비' : complete ? '세트 기록' : resting ? '휴식 시간' : '현재 세트 시간');
    const seconds = resting ? workout.rest - Math.floor((ms - secondDone) / 1000)
      : third ? Math.floor((ms - restEnd) / 1000) : workout.setTime + Math.floor(ms / 1000);
    text('[data-time]', next ? '준비 중' : complete ? '완료' : clock(seconds));
    text('[data-name]', item.name);
    text('[data-caption]', ('equipment' in item ? item.equipment + ' · ' : '') + '승인 중량 ' + item.kg + 'kg');
    text('[data-kg]', next ? item.kg : workout.kg);
    text('[data-target]', repRange(item) + '회 × ' + item.sets + '세트');
    text('[data-count]', done);
    get('.progress').style.setProperty('--filled', String(done / item.sets));
    panel.querySelectorAll<HTMLElement>('[data-set]').forEach((row, i) => {
      row.toggleAttribute('data-checked', i < done);
      row.toggleAttribute('data-active', !next && i === done && (done === 1 || third));
      row.querySelector('[data-prior]')!.textContent = next ? '—' : workout.previous[i] + '회';
      row.querySelector('[data-reps]')!.textContent = String(next ? item.min : current[i]);
    });
    text('.action', next ? '운동 시작하기' : complete ? '다음 종목으로' : resting ? '휴식 종료'
      : (done + 1) + '세트 완료');
  }

  // A single travelling tip follows the same cubic as the SVG. Only completed
  // weeks update the numeric summary, including the hold at the seventh week.
  const arrivals = points.map((_, i) => i === points.length - 1 ? 6900 : 300 + i * 780);
  function growth(ms: number) {
    const index = Math.max(0, arrivals.findLastIndex(t => ms >= t));
    const point = points[index];
    const next = points[index + 1];
    let x = point.x, y = point.y;
    if (next) {
      const recovery = index === points.length - 2;
      const start = recovery ? arrivals[index + 1] - 960 : arrivals[index];
      const t = Math.max(0, (ms - start) / (arrivals[index + 1] - start));
      // Ease into the initial movement and out of the dip without pausing at each dot.
      const u = recovery ? smooth(t) : index === 0 ? t*t*(2-t)
        : index === points.length - 3 ? t*(1+t-t*t) : t;
      x += (next.x - point.x) * u;
      y += (next.y - point.y) * smooth(u);
    }
    get('[data-reveal]').setAttribute('width', String(x));
    get('[data-tip]').setAttribute('transform', 'translate(' + x + ' ' + y + ')');
    if (stage.dataset.snapshot === String(index)) return;
    stage.dataset.snapshot = String(index);
    panel.querySelectorAll('[data-sample]').forEach((dot, i) => {
      dot.setAttribute('opacity', i <= index ? '1' : '0');
      dot.toggleAttribute('data-current', i === index);
    });
    text('[data-week-label]', (index + 1) + '주차');
    text('[data-latest]', point.kg);
    text('[data-previous]', index ? point.previous + 'kg' : '—');
    const delta = point.delta;
    get('.delta').dataset.direction = !delta ? 'flat' : delta > 0 ? 'up' : 'down';
    text('[data-delta]', delta === null ? '—' : (delta > 0 ? '+' : '') + delta + 'kg');
  }

  const reveal = [1500, 2200, 2900];
  function deload(ms: number) {
    get('.comparison').toggleAttribute('data-initial', ms < 850);
    panel.querySelectorAll('[data-row]').forEach((row, i) => row.toggleAttribute('data-waiting', ms < reveal[i]));
    get('.sequence').toggleAttribute('data-applied', ms >= 5100);
  }

  const scenes = {
    'routine-panel': { render: routine, marks: [...visits.map(v => v.at), ...resultsAt].sort((a,b) => a-b), end: 9600, still: 5350 },
    'workout-panel': {
      render: sets, end, still: thirdDone,
      marks: [
        850, 1650, thirdInput, ...presses.flatMap(at => [at - pressDuration, at]),
        ...secondsUntil(0, end), ...secondsUntil(restEnd, thirdDone),
      ].sort((a, b) => a - b),
    },
    'growth-panel': { render: growth, marks: arrivals, end: 7800, still: 7800 },
    'deload-panel': { render: deload, marks: [850, ...reveal, 5100], end: 7600, still: 7600 },
  };
  const scene = scenes[panel.id as keyof typeof scenes];
  return { ...scene, panel, stage, label, continuous: scene.render === growth };
}

export function createPlayback(panels: HTMLElement[]) {
  const scenes = panels.map(makeScene);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let scene = scenes[0];
  let visible = false;
  let paused = false;
  let elapsed = 0;
  let started: number | undefined;
  let frame = 0;
  let timer = 0;

  function stop() {
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    if (started !== undefined) elapsed = Math.min(scene.end, performance.now() - started);
    started = undefined;
  }

  function control(state: 'running' | 'waiting' | 'paused' | 'complete') {
    scene.panel.dataset.state = state;
    scene.label.textContent = { running: '일시 정지', waiting: '일시 정지', paused: '이어서 재생', complete: '다시 보기' }[state];
  }

  // Save only at user and navigation boundaries, never on animation frames.
  function remember() {
    const homePlayback = { id: scene.panel.id, elapsed, paused };
    history.replaceState({ ...history.state, homePlayback }, '');
  }

  function tick() {
    if (started === undefined) return;
    const ms = Math.min(scene.end, performance.now() - started);
    scene.render(ms);
    if (ms === scene.end) {
      stop();
      control('complete');
      remember();
    } else if (scene.continuous) {
      frame = requestAnimationFrame(tick);
    } else {
      const next = scene.marks.find(at => at > ms) ?? scene.end;
      timer = window.setTimeout(tick, Math.ceil(next - ms));
    }
  }

  function sync() {
    stop();
    if (reduced.matches) elapsed = scene.end;
    if (elapsed === scene.end) {
      scene.render(reduced.matches ? scene.still : scene.end);
      control('complete');
    } else if (paused || !visible || document.hidden || document.documentElement.dataset.font === 'pending') {
      scene.render(elapsed);
      // Automatic suspension does not change the user's playback choice.
      control(paused ? 'paused' : 'waiting');
    } else {
      control('running');
      started = performance.now() - elapsed;
      tick();
    }
  }

  // Observe the card itself so a tall heading cannot start a demo below the fold.
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.target !== scene.stage) continue;
      visible = entry.intersectionRatio >= .45;
      sync();
    }
  }, { threshold: .45 });

  function select(index: number) {
    stop();
    observer.disconnect();
    delete scene.panel.dataset.state;
    scene = scenes[index];
    visible = false;
    const saved = history.state?.homePlayback;
    const restore = saved?.id === scene.panel.id;
    paused = restore && saved.paused;
    elapsed = restore ? Math.min(saved.elapsed, scene.end) : 0;
    sync();
    observer.observe(scene.stage);
  }

  scenes.forEach(item => item.panel.querySelector('.playback')!.addEventListener('click', () => {
    if (item !== scene || reduced.matches) return;
    if (elapsed === scene.end) {
      elapsed = 0;
      paused = false;
    } else {
      paused = !paused;
    }
    sync();
    remember();
  }));
  window.addEventListener('pagehide', () => {
    stop();
    remember();
  });
  document.addEventListener('visibilitychange', sync);
  document.addEventListener('fontsettled', sync, { once: true });
  window.addEventListener('pageshow', sync);
  reduced.addEventListener('change', sync);
  return { select };
}
