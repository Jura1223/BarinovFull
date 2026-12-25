import { useEffect, type RefObject } from "react";

/**
 * Движение на странице. Включается только классом html.fx, который ставит короткий скрипт в index.html.
 * Нет скриптов или включено «уменьшить движение»: всё видно сразу и ничего не двигается.
 * Правило: одно появление на раздел, группа выезжает разом. Каждую карточку по ходу прокрутки не двигаем:
 * это утомляет. Без появления нарочно стоят сетка клиентов, услуги, проекты, Kwork, фото и вопросы.
 */
export const fxOn = () => document.documentElement.classList.contains("fx");

const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";
const mouse = () => matchMedia("(hover: hover) and (pointer: fine)").matches;

export function useMotion() {
  useEffect(() => {
    if (!fxOn()) return;
    const stops = [groupsLand(), lightWords(), cursorLight(), magnet(), restOffscreen()];
    return () => stops.forEach((s) => s());
  }, []);
}

/** Группы, которые прилетают целиком */
const GROUPS = ".stars, .logos, .tiles, .money, .process ol";
/** Ленты: карточки выезжают справа друг за другом */
const STRIPS = ".strip, .review-strip";

function groupsLand() {
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        const strip = e.target.matches(STRIPS);
        const big = innerWidth >= 760;
        let n = 0;
        for (const el of [...e.target.children] as HTMLElement[]) {
          if (!("fly" in el.dataset)) continue;
          delete el.dataset.fly;
          const r = el.getBoundingClientRect();
          // Пролистали мимо или карточка за краем ленты: просто стоит на месте
          if (r.bottom < 0 || r.left > innerWidth || r.right < 0) continue;
          // -1 у левого края, 0 посередине, 1 у правого
          const side = (r.left + r.width / 2) / (innerWidth / 2) - 1;
          const from = strip
            ? `translate3d(${big ? 130 : 80}px, 0, 0) rotate(3deg) scale(0.95)`
            : `translate3d(${side * (big ? 90 : 34)}px, ${big ? 80 : 46}px, 0) rotate(${side * 5}deg) scale(0.94)`;
          el.animate(
            [
              { opacity: 0, transform: from },
              { opacity: 1, offset: 0.45 },
              { opacity: 1, transform: "none" },
            ],
            { duration: 1000, delay: Math.min(n++, 5) * 80, easing: EASE, fill: "backwards" },
          );
        }
      }),
    { rootMargin: "99999px 0px -12% 0px" },
  );
  document.querySelectorAll(`${GROUPS}, ${STRIPS}`).forEach((box) => {
    // Уже видимое не прячем, иначе мигнёт
    if (box.getBoundingClientRect().top < innerHeight) return;
    for (const el of box.children) (el as HTMLElement).dataset.fly = "";
    io.observe(box);
  });
  return () => io.disconnect();
}

/** Цитата: слова загораются, пока до них долистывают */
function lightWords() {
  const box = document.querySelector<HTMLElement>(".my-words blockquote");
  if (!box || box.getBoundingClientRect().top < innerHeight) return () => {};
  let words = [...box.querySelectorAll<HTMLElement>(".w")];
  box.classList.add("dim");
  let raf = 0;
  const run = () => {
    raf = 0;
    const r = box.getBoundingClientRect();
    if (r.top > innerHeight) return;
    words = words.filter((w) => {
      const a = w.getBoundingClientRect();
      // Внутри строки свет идёт слева направо
      if (a.top + ((a.left - r.left) / r.width) * a.height > innerHeight * 0.78) return true;
      w.classList.add("lit");
      return false;
    });
    if (!words.length) removeEventListener("scroll", ask);
  };
  const ask = () => (raf ||= requestAnimationFrame(run));
  addEventListener("scroll", ask, { passive: true });
  return () => {
    cancelAnimationFrame(raf);
    removeEventListener("scroll", ask);
  };
}

/** Кольцо и последняя кнопка двигаются всё время: вне экрана ставим на паузу */
function restOffscreen() {
  const io = new IntersectionObserver((es) =>
    es.forEach((e) => e.target.classList.toggle("rest", !e.isIntersecting)),
  );
  document.querySelectorAll(".portrait, .contact-text").forEach((e) => io.observe(e));
  return () => io.disconnect();
}

/** Последняя кнопка тянется к курсору, когда он рядом */
function magnet() {
  const btn = document.querySelector<HTMLElement>(".contact .btn");
  if (!btn || !mouse()) return () => {};
  const box = btn.closest<HTMLElement>(".contact")!;
  let x = 0;
  let y = 0;
  const pull = (nx: number, ny: number) => {
    x = nx;
    y = ny;
    btn.style.translate = `${x}px ${y}px`;
  };
  const on = (e: PointerEvent) => {
    const r = btn.getBoundingClientRect();
    // Считаем от места, где кнопка стоит сама, без уже сделанного сдвига
    const dx = e.clientX - (r.left + r.width / 2 - x);
    const dy = e.clientY - (r.top + r.height / 2 - y);
    const near = Math.abs(dx) < r.width / 2 + 90 && Math.abs(dy) < r.height / 2 + 80;
    pull(near ? dx * 0.16 : 0, near ? dy * 0.26 : 0);
  };
  const off = () => pull(0, 0);
  box.addEventListener("pointermove", on, { passive: true });
  box.addEventListener("pointerleave", off);
  return () => {
    box.removeEventListener("pointermove", on);
    box.removeEventListener("pointerleave", off);
  };
}

/** Мягкий свет на карточке под курсором. Только там, где есть мышь */
function cursorLight() {
  if (!mouse()) return () => {};
  const on = (e: PointerEvent) => {
    const c = (e.target as Element).closest?.<HTMLElement>(".card, .logos li, .facts");
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", `${e.clientX - r.left}px`);
    c.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  document.addEventListener("pointermove", on, { passive: true });
  return () => document.removeEventListener("pointermove", on);
}

type Spark = { x: number; y: number; z: number; vx: number; vy: number; t: number; life: number };

/**
 * Первый экран: искры поднимаются от светящегося кольца, портрет чуть поворачивается за курсором.
 * Рисуем, только пока экран виден. z: близость искры, ближние крупнее, быстрее и сильнее сдвигаются за мышью.
 */
export function useHeroMotion(
  hero: RefObject<HTMLElement | null>,
  canvas: RefObject<HTMLCanvasElement | null>,
) {
  useEffect(() => {
    if (!fxOn()) return;
    const box = hero.current!;
    const cv = canvas.current!;
    const g = cv.getContext("2d")!;
    const face = box.querySelector<HTMLElement>(".portrait")!;

    // Одна заранее нарисованная искра: размывать каждую на лету дорого
    const dot = document.createElement("canvas");
    dot.width = dot.height = 64;
    const d = dot.getContext("2d")!;
    const glow = d.createRadialGradient(32, 32, 0, 32, 32, 32);
    glow.addColorStop(0, "rgba(255,226,196,1)");
    glow.addColorStop(0.16, "rgba(255,150,70,0.95)");
    glow.addColorStop(0.4, "rgba(255,106,0,0.28)");
    glow.addColorStop(1, "rgba(255,106,0,0)");
    d.fillStyle = glow;
    d.fillRect(0, 0, 64, 64);

    let w = 0;
    let h = 0;
    let ring = { x: 0, y: 0, r: 0 };
    const size = () => {
      const k = Math.min(1.5, devicePixelRatio);
      w = box.clientWidth;
      h = box.clientHeight;
      cv.width = w * k;
      cv.height = h * k;
      g.setTransform(k, 0, 0, k, 0, 0);
      // Кольцо на фото: центр и радиус в долях от картинки
      const b = box.getBoundingClientRect();
      const p = face.getBoundingClientRect();
      ring = {
        x: p.left - b.left + p.width * 0.497,
        y: p.top - b.top + p.height * 0.557,
        r: p.width * 0.456,
      };
    };
    size();

    const born = (s: Spark, first = false) => {
      s.z = Math.random() ** 2;
      s.life = 5 + Math.random() * 6;
      s.t = first ? Math.random() * s.life : 0;
      if (Math.random() < 0.7) {
        // С кольца: оба бока и верх, низ закрыт плечами и текстом
        const a = -Math.PI * (Math.random() * 1.24 - 0.12);
        const r = ring.r * (0.97 + Math.random() * 0.1);
        s.x = ring.x + Math.cos(a) * r;
        s.y = ring.y + Math.sin(a) * r;
      } else {
        s.x = Math.random() * w;
        s.y = h * (0.15 + Math.random() * 0.85);
      }
      s.vx = (Math.random() - 0.5) * 9;
      s.vy = -(6 + Math.random() * 10 + s.z * 16);
      return s;
    };
    const sparks = Array.from({ length: w < 760 ? 34 : 80 }, () => born({} as Spark, true));

    // Курсор: куда смотрим (tx, ty) и где сейчас (mx, my), от -1 до 1
    let tx = 0;
    let ty = 0;
    let mx = 0;
    let my = 0;
    const move = (e: PointerEvent) => {
      tx = (e.clientX / innerWidth) * 2 - 1;
      ty = (e.clientY / innerHeight) * 2 - 1;
    };
    const home = () => (tx = ty = 0);

    let raf = 0;
    let last = 0;
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const ease = 1 - Math.exp(-dt * 4.5);
      mx += (tx - mx) * ease;
      my += (ty - my) * ease;
      // Курсор стоит или его нет: страницу зря не пересчитываем
      if (Math.abs(tx - mx) + Math.abs(ty - my) > 0.001) {
        face.style.setProperty("--tx", mx.toFixed(4));
        face.style.setProperty("--ty", my.toFixed(4));
      }
      g.clearRect(0, 0, w, h);
      g.globalCompositeOperation = "lighter";
      for (const s of sparks) {
        s.t += dt;
        if (s.t > s.life) born(s);
        s.x += (s.vx + Math.sin(now / 1300 + s.life * 9) * 7) * dt;
        s.y += s.vy * dt;
        const k = s.t / s.life;
        const show = Math.min(1, k * 6) * Math.min(1, (1 - k) * 2.2);
        const blink = 0.72 + 0.28 * Math.sin(now / 260 + s.life * 20);
        // Под шапкой гаснут, чтобы не мешать читать меню
        const top = Math.min(1, Math.max(0, (s.y - 62) / 50));
        g.globalAlpha = show * blink * top * (0.45 + 0.5 * s.z);
        const r = 5 + s.z * 11;
        const far = 6 + s.z * 34;
        g.drawImage(dot, s.x - mx * far - r, s.y - my * far * 0.7 - r, r * 2, r * 2);
      }
      raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (!e.isIntersecting) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    });
    io.observe(box);
    const ro = new ResizeObserver(size);
    ro.observe(box);
    cv.classList.add("on");
    if (mouse()) {
      addEventListener("pointermove", move, { passive: true });
      document.documentElement.addEventListener("pointerleave", home);
    }
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", home);
    };
  }, [hero, canvas]);
}
