const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function count(el: HTMLElement, delay: number) {
  const final = (el.dataset.count ||= el.textContent!.trim());
  const total = parseInt(final.replace(/\D/g, ''), 10);
  const prefix = final.startsWith('+') ? '+' : '';
  const start = performance.now() + delay;
  el.dataset.run = String(start);
  const tick = (now: number) => {
    if (el.dataset.run !== String(start)) return;
    const t = Math.min(Math.max((now - start) / 900, 0), 1);
    el.textContent = t === 1 ? final : prefix + Math.round(total * (1 - (1 - t) ** 3));
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

if (!calm) {
  let goingUp = false;
  let lastY = window.scrollY;
  window.addEventListener(
    'scroll',
    () => {
      if (window.scrollY !== lastY) goingUp = window.scrollY < lastY;
      lastY = window.scrollY;
    },
    { passive: true },
  );

  const leave = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) (target as HTMLElement).dataset.state = 'armed';
    }
  });

  const enter = new IntersectionObserver(
    (entries) => {
      const arriving = entries.filter((e) => e.isIntersecting && (e.target as HTMLElement).dataset.state === 'armed');
      if (goingUp) arriving.reverse();

      const turns: Record<string, number> = {};
      for (const entry of arriving) {
        const el = entry.target as HTMLElement;
        const kind = el.dataset.reveal!;
        const turn = Math.min(turns[kind] ?? 0, 5);
        turns[kind] = turn + 1;
        el.style.setProperty('--order', String(turn));
        el.style.setProperty('--dir', goingUp ? '-1' : '1');
        el.dataset.from = goingUp ? 'above' : 'below';
        el.dataset.state = 'in';
        const figure = el.querySelector<HTMLElement>('[data-count]');
        if (figure) count(figure, turn * 90);
      }
    },
    { rootMargin: '-6% 0px' },
  );

  document.querySelectorAll('[data-reveal]').forEach((el) => {
    leave.observe(el);
    enter.observe(el);
  });
}

const loops = new IntersectionObserver((entries) => {
  for (const entry of entries) (entry.target as HTMLElement).toggleAttribute('data-paused', !entry.isIntersecting);
});
document.querySelectorAll('[data-loop]').forEach((el) => loops.observe(el));

document.querySelectorAll<HTMLElement>('[data-belt]').forEach((belt) => {
  let frame = 0;
  const glideTo = (target: number) => {
    cancelAnimationFrame(frame);
    const step = () => {
      const animation = belt.getAnimations()[0];
      if (!animation) return;
      const next = animation.playbackRate + (target - animation.playbackRate) * 0.1;
      const done = Math.abs(target - next) < 0.01;
      animation.playbackRate = done ? target : next;
      if (!done) frame = requestAnimationFrame(step);
    };
    step();
  };
  belt.addEventListener('pointerenter', (event) => event.pointerType === 'mouse' && glideTo(0));
  belt.addEventListener('pointerleave', () => glideTo(1));
  belt.addEventListener('focusin', () => glideTo(0));
  belt.addEventListener('focusout', () => glideTo(1));
});

if (!calm) {
  document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
    const entrance = el.closest('[data-reveal]')?.getAnimations()[0];
    const delay = Number(entrance?.effect?.getTiming().delay ?? 0);
    const elapsed = Number(entrance?.currentTime ?? Infinity);
    if (elapsed < delay) count(el, delay - elapsed);
  });
}

if (!calm) {
  document.querySelectorAll<HTMLElement>('.mascot').forEach((mascot) => {
    const img = mascot.querySelector('img')!;
    let jump: Animation | undefined;
    const hop = () => {
      if (jump?.playState === 'running') return;
      jump = img.animate(
        [
          { transform: 'none', easing: 'ease-out' },
          { transform: 'scale(1.05, .93)', offset: 0.18, easing: 'cubic-bezier(.2,.7,.3,1)' },
          { transform: 'translateY(-17%) scale(.98, 1.03)', offset: 0.5, easing: 'cubic-bezier(.6,0,.8,.4)' },
          { transform: 'scale(1.04, .95)', offset: 0.8, easing: 'ease-out' },
          { transform: 'none' },
        ],
        { duration: 620 },
      );
    };
    mascot.addEventListener('pointerenter', hop);
    mascot.addEventListener('click', hop);
  });
}

const progress = document.getElementById('scroll-progress');
if (progress) {
  let distance = 0;
  let queued = false;
  const wide = window.matchMedia('(min-width: 48rem)');
  const update = () => {
    queued = false;
    const done = distance > 0 ? window.scrollY / distance : 0;
    progress.style.scale = `${done > 0.998 ? 1 : Math.max(done, 0)} 1`;
  };
  window.addEventListener(
    'scroll',
    () => {
      if (queued || !wide.matches) return;
      queued = true;
      requestAnimationFrame(update);
    },
    { passive: true },
  );
  const measure = () => {
    distance = document.documentElement.scrollHeight - window.innerHeight;
    update();
  };
  window.addEventListener('resize', measure);
  wide.addEventListener('change', measure);
  new ResizeObserver(measure).observe(document.documentElement);
}
