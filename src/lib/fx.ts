import { useEffect } from "react";

/**
 * Движение на странице. Всё включается только классом html.fx, который ставит короткий скрипт в index.html.
 * Нет скриптов или включено «уменьшить движение»: всё видно сразу и ничего не двигается.
 */
export const fxOn = () => document.documentElement.classList.contains("fx");

/** Карточки, которые прилетают по одной */
const CARDS =
  ".stars > li, .folk > li, .logos > li, .tiles > li, .flag-side > figure, .growth, .money > .card, .case-b-media > figure, .case-pair > *, .service-main, .service, .ways li, .project, .process li, .backstage > li, .next-links > a, .case-extra > li";
/** Ленты прилетают целиком: карточки едут друг за другом справа */
const STRIPS = ".strip, .review-strip, .kwork-strip, .people-strip";
const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";

export function useReveal() {
  useEffect(() => {
    if (!fxOn()) return;
    const stops = [reveal(), flyIn(), flyStrips(), lightWords(), cursorLight()];
    return () => stops.forEach((s) => s());
  }, []);
}

/** Заголовки: мягко поднимаются (.rv) */
function reveal() {
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        io.unobserve(e.target);
      }),
    { rootMargin: "0px 0px -5% 0px", threshold: 0.05 },
  );
  document.querySelectorAll(".rv").forEach((e) => io.observe(e));
  return () => io.disconnect();
}

/** Прячем только то, что ещё ниже экрана: уже видимое не должно мигать */
function hide(els: Iterable<HTMLElement>) {
  const out: HTMLElement[] = [];
  const all = [...els];
  const below = all.map((e) => !e.offsetParent || e.getBoundingClientRect().top > innerHeight);
  all.forEach((e, i) => {
    if (!below[i]) return;
    e.dataset.fly = "";
    // Общая обёртка больше не появляется сама, это делают карточки внутри неё
    e.parentElement?.closest(".rv")?.classList.add("in");
    out.push(e);
  });
  return out;
}

const land = (e: HTMLElement, from: Keyframe, delay: number, duration: number) => {
  delete e.dataset.fly;
  e.animate([{ opacity: 0, ...from }, { opacity: 1, offset: 0.45 }, { transform: "none" }], {
    duration,
    delay,
    easing: EASE,
    fill: "backwards",
  });
};

/** Быстро пролистали мимо: карточка уже выше экрана, ей просто пора стоять на месте */
const skip = (io: IntersectionObserver, el: Element) => {
  io.unobserve(el);
  delete (el as HTMLElement).dataset.fly;
};

/** Карточка летит снизу и со своего края экрана, чуть повёрнутая, и ложится ровно на место */
function flyIn() {
  const io = new IntersectionObserver(
    (es) => {
      const now = es
        .filter((e) => {
          if (e.isIntersecting && e.boundingClientRect.bottom < 0) skip(io, e.target);
          return e.isIntersecting && e.boundingClientRect.bottom >= 0;
        })
        .sort(
          (a, b) =>
            a.boundingClientRect.top - b.boundingClientRect.top ||
            a.boundingClientRect.left - b.boundingClientRect.left,
        );
      const w = innerWidth;
      const big = w >= 760;
      now.forEach((e, i) => {
        const el = e.target as HTMLElement;
        io.unobserve(el);
        const r = e.boundingClientRect;
        // -1 у левого края, 0 посередине, 1 у правого
        const side = Math.max(-1, Math.min(1, (r.left + r.width / 2 - w / 2) / (w / 2)));
        // Широкой карточке хватает меньшего наклона, иначе углы уходят далеко
        const turn = (r.width > w * 0.7 ? 0 : big ? 7 : 5) * side;
        const x = side * (big ? 110 : 46);
        const y = big ? 120 : 74;
        land(
          el,
          { transform: `translate3d(${x}px, ${y}px, 0) rotate(${turn}deg) scale(0.9)` },
          Math.min(i, 7) * 75,
          1100,
        );
      });
    },
    { rootMargin: "99999px 0px -7% 0px" },
  );
  hide(document.querySelectorAll<HTMLElement>(CARDS)).forEach((e) => io.observe(e));
  return () => io.disconnect();
}

function flyStrips() {
  const kids = (s: Element) => [...s.children] as HTMLElement[];
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        let n = 0;
        kids(e.target).forEach((k) => {
          if (!("fly" in k.dataset)) return;
          const r = k.getBoundingClientRect();
          // Что за краем экрана, просто лежит на месте: пальцем долистают
          if (r.bottom < 0 || r.left > innerWidth || r.right < 0) return void delete k.dataset.fly;
          const i = n++;
          land(
            k,
            { transform: `translate3d(${90 + i * 46}px, 34px, 0) rotate(${3 + i}deg) scale(0.94)` },
            i * 80,
            1150,
          );
        });
      }),
    { rootMargin: "99999px 0px -14% 0px" },
  );
  document.querySelectorAll(STRIPS).forEach((s) => hide(kids(s)).length && io.observe(s));
  return () => io.disconnect();
}

/** Цитата: слова загораются, пока их читают */
function lightWords() {
  const boxes = [...document.querySelectorAll<HTMLElement>(".my-words blockquote")].map((box) => ({
    box,
    words: [...box.querySelectorAll<HTMLElement>(".w")],
  }));
  if (!boxes.length) return () => {};
  boxes.forEach((b) => b.box.classList.add("dim"));
  return onScroll(() => {
    for (const b of boxes) {
      if (!b.words.length) continue;
      const r = b.box.getBoundingClientRect();
      if (r.top > innerHeight) continue;
      const line = innerHeight * 0.72;
      b.words = b.words.filter((w) => {
        const a = w.getBoundingClientRect();
        // Внутри строки свет идёт слева направо
        if (a.top + ((a.left - r.left) / r.width) * a.height > line) return true;
        w.classList.add("lit");
        return false;
      });
    }
  });
}

/** Мягкий свет на карточке под курсором. Только там, где есть мышь */
function cursorLight() {
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return () => {};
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

/** Не чаще одного раза за кадр, плюс сразу при подключении */
export function onScroll(run: () => void) {
  let raf = 0;
  const ask = () =>
    (raf ||= requestAnimationFrame(() => {
      raf = 0;
      run();
    }));
  ask();
  addEventListener("scroll", ask, { passive: true });
  addEventListener("resize", ask);
  return () => {
    cancelAnimationFrame(raf);
    removeEventListener("scroll", ask);
    removeEventListener("resize", ask);
  };
}
