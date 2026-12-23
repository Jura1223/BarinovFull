/**
 * «Плейхед» на портрете: слева от линии кадр после монтажа, справа исходник с камеры.
 *
 * При открытии линия один раз проходит по кадру и встаёт на место.
 * Дальше её двигает курсор, а на телефоне палец (вертикальная прокрутка при этом работает как обычно).
 * В покое ничего не считается. Нет скриптов или просят меньше движения: линия просто стоит на месте.
 */
const REST = 0.74;

const ease = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);

export function startPlayhead(box: HTMLElement) {
  const raw = box.querySelector<HTMLImageElement>(".raw")!;
  const line = box.querySelector<HTMLElement>(".playhead")!;
  let width = box.clientWidth;
  let x = 1.02;
  let target = REST;
  let raf = 0;
  let intro = 0;
  let timer = 0;
  let dragging = false;

  const draw = () => {
    raw.style.clipPath = `inset(0 0 0 ${(Math.min(1, x) * 100).toFixed(2)}%)`;
    line.style.transform = `translate3d(${(x * width).toFixed(1)}px,0,0)`;
  };
  const chase = () => {
    x += (target - x) * 0.16;
    if (Math.abs(target - x) < 0.0008) x = target;
    draw();
    raf = x === target ? 0 : requestAnimationFrame(chase);
  };
  const go = (v: number) => {
    target = v;
    cancelAnimationFrame(intro);
    intro = 0;
    clearTimeout(timer);
    box.classList.add("live");
    raf ||= requestAnimationFrame(chase);
  };

  const play = () => {
    box.classList.add("live");
    const t0 = performance.now();
    const step = (t: number) => {
      const s = (t - t0) / 1000;
      // Туда: показываем исходник. Обратно: проявляем готовый кадр
      if (s < 1.15) x = 1.02 + (0.05 - 1.02) * ease(s / 1.15);
      else if (s < 1.4) x = 0.05;
      else x = 0.05 + (REST - 0.05) * ease(Math.min(1, (s - 1.4) / 1.5));
      draw();
      intro = s < 2.9 ? requestAnimationFrame(step) : 0;
    };
    intro = requestAnimationFrame(step);
  };

  const at = (e: PointerEvent) => {
    const r = box.getBoundingClientRect();
    return Math.min(0.98, Math.max(0.03, (e.clientX - r.left) / r.width));
  };
  const move = (e: PointerEvent) => {
    if (e.pointerType === "mouse" || dragging) go(at(e));
  };
  const down = (e: PointerEvent) => {
    if (e.pointerType === "mouse") return;
    dragging = true;
    go(at(e));
  };
  const leave = () => {
    dragging = false;
    if (box.classList.contains("live")) go(REST);
  };
  const size = () => {
    width = box.clientWidth;
    draw();
  };

  draw();
  void raw
    .decode()
    .catch(() => undefined)
    .then(() => (timer = window.setTimeout(play, 700)));
  const ro = new ResizeObserver(size);
  ro.observe(box);
  box.addEventListener("pointermove", move);
  box.addEventListener("pointerdown", down);
  box.addEventListener("pointerleave", leave);
  box.addEventListener("pointerup", leave);
  box.addEventListener("pointercancel", leave);
  return () => {
    ro.disconnect();
    clearTimeout(timer);
    cancelAnimationFrame(raf);
    cancelAnimationFrame(intro);
    box.removeEventListener("pointermove", move);
    box.removeEventListener("pointerdown", down);
    box.removeEventListener("pointerleave", leave);
    box.removeEventListener("pointerup", leave);
    box.removeEventListener("pointercancel", leave);
  };
}
