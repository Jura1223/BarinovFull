// Запускается автоматически после `vite build` (см. package.json → "build").
// Собирает каждую страницу в отдельный HTML-файл, чтобы поисковики и нейросети видели весь текст
// без выполнения скриптов, а прямые адреса работали на GitHub Pages:
//   dist/index.html, dist/<страница>/index.html, dist/404.html, dist/sitemap.xml
import { createServer } from "vite";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const template = fs.readFileSync(path.join(dist, "index.html"), "utf-8");

const ROOT = '<div id="root"></div>';
const HEAD = /<!--HEAD-->[\s\S]*?<!--\/HEAD-->/;
const HOME_ONLY = /<!--HOME-->([\s\S]*?)<!--\/HOME-->/g;
if (!template.includes(ROOT) || !HEAD.test(template)) throw new Error("В dist/index.html не найдены метки #root или HEAD");

const server = await createServer({ root, appType: "custom", logLevel: "error", server: { middlewareMode: true } });
try {
  const m = await server.ssrLoadModule("/src/prerender.tsx");
  for (const page of [...m.pages, m.notFound]) {
    const body = m.renderPage(page.slug);
    // Функции вместо строк: в тексте могут быть символы $, которые replace трактует особо
    const html = template
      .replace(HEAD, () => m.renderHead(page))
      .replace(HOME_ONLY, (_, inner) => (page.slug === "" ? inner.trim() : ""))
      .replace(ROOT, () => `<div id="root">${body}</div>`);
    const file = page.slug === "404" ? path.join(dist, "404.html") : path.join(dist, page.slug, "index.html");
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, html);
    console.log(`prerender: /${page.slug} (${(html.length / 1024).toFixed(0)} KB)`);
  }
  fs.writeFileSync(path.join(dist, "sitemap.xml"), m.sitemap());
} finally {
  await server.close();
}
