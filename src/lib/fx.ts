import { useEffect } from "react";

/**
 * Появление блоков при прокрутке (.rv) и «цветокоррекция» фото (.grade).
 * Скрытое состояние включается только классом html.fx, который ставит короткий скрипт в index.html.
 * Нет скриптов или включено «уменьшить движение»: всё видно сразу.
 */
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".rv, .grade");
    if (!document.documentElement.classList.contains("fx")) return;
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          io.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -12% 0px", threshold: 0.05 },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
}
