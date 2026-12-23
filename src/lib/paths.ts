/** Адреса страниц с учётом базового пути сборки (свой домен или GitHub Pages в папке). */
const BASE = import.meta.env.BASE_URL || "/";

export const SITE_URL = "https://yurabarinov.ru";

/** "/about/" → адрес с базовым путём. Якоря и внешние ссылки не трогает. */
export function href(path: string) {
  return path.startsWith("/") ? BASE + path.slice(1) : path;
}

/** Адрес страницы без базового пути: "" для главной, "about" для /about/. */
export function slugFrom(pathname: string) {
  const p = pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname;
  return p.replace(/index\.html$/, "").replace(/^\/+|\/+$/g, "");
}

/** Ссылка на Telegram с черновиком сообщения. Сообщение не отправляется само. */
export function tg(draft?: string) {
  return "https://t.me/yurabarinov" + (draft ? "?text=" + encodeURIComponent(draft) : "");
}
