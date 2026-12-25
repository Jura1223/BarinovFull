// Проверки собранного сайта в настоящем браузере. Запуск: npm run build && npm test
// Нужен установленный Chrome или Edge. Сеть не нужна: запросы наружу здесь отключены.
import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import { preview } from "vite";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const PAGES = [
  "",
  "prodyusirovanie/",
  "kontent-strategiya/",
  "scenarii-i-montazh/",
  "cases/igor-vorontsov/",
  "about/",
];
const PHONE = { width: 390, height: 844 };
const DESK = { width: 1366, height: 768 };

let server, browser, url;

before(async () => {
  assert.ok(fs.existsSync(path.join(dist, "index.html")), "Сначала соберите сайт: npm run build");
  server = await preview({ root, preview: { port: 4499, strictPort: false }, logLevel: "error" });
  url = server.resolvedUrls.local[0];
  for (const channel of ["chrome", "msedge"])
    browser ??= await chromium.launch({ channel }).catch(() => undefined);
  assert.ok(browser, "Не найден Chrome или Edge");
});
after(async () => {
  await browser?.close();
  await server?.close();
});

/** Новая вкладка. Собирает ошибки страницы и адреса запросов, наружу никого не выпускает. */
async function open(slug, { size = DESK, phone = size === PHONE, js = true } = {}) {
  const ctx = await browser.newContext({
    viewport: size,
    hasTouch: phone,
    isMobile: phone,
    javaScriptEnabled: js,
  });
  const page = await ctx.newPage();
  page.setDefaultTimeout(9000);
  page.errors = [];
  page.requests = [];
  page.on("pageerror", (e) => page.errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error" && !/ERR_FAILED/.test(m.text())) page.errors.push(m.text());
  });
  page.on("request", (r) => page.requests.push(r.url()));
  await page.route(
    (u) => u.origin !== new URL(url).origin,
    (r) => r.abort(),
  );
  await page.goto(url + slug, { waitUntil: "load" });
  page.done = () => ctx.close();
  return page;
}
const html = (slug) => fs.readFileSync(path.join(dist, slug, "index.html"), "utf8");
/** Дождаться конца плавной прокрутки: положение не меняется шесть замеров подряд. */
const settle = (page) =>
  page.evaluate(async () => {
    let y = scrollY;
    for (let same = 0; same < 6;) {
      await new Promise((r) => setTimeout(r, 100));
      same = scrollY === y ? same + 1 : 0;
      y = scrollY;
    }
    return y;
  });

test("HTML без скриптов: заголовок, описание, canonical, разметка для поиска", () => {
  const seen = new Set();
  for (const slug of PAGES) {
    const h = html(slug);
    const pick = (re) => h.match(re)?.[1] ?? "";
    const title = pick(/<title>([^<]+)/);
    const description = pick(/name="description" content="([^"]+)/);
    assert.ok(title && !seen.has(title), `${slug}: заголовок пустой или повторяется`);
    seen.add(title);
    assert.ok(description.length > 80, `${slug}: короткое описание`);
    assert.equal(pick(/rel="canonical" href="([^"]+)/), `https://yurabarinov.ru/${slug}`);
    assert.equal(h.match(/<h1[\s>]/g)?.length, 1, `${slug}: нужен ровно один h1`);
    const graph = JSON.parse(pick(/ld\+json">([\s\S]*?)<\/script>/))["@graph"];
    const faq = graph.find((n) => n["@type"] === "FAQPage");
    for (const q of faq?.mainEntity ?? []) {
      assert.ok(h.includes(q.name), `${slug}: вопроса «${q.name}» нет на странице`);
      assert.ok(q.acceptedAnswer.text.length > 20);
    }
    assert.ok(!/—|–/.test(h), `${slug}: длинное тире в тексте`);
    assert.ok(!/5000\+/.test(h), `${slug}: устаревшая цифра отзывов`);
  }
  const map = fs.readFileSync(path.join(dist, "sitemap.xml"), "utf8");
  for (const slug of PAGES) assert.ok(map.includes(`<loc>https://yurabarinov.ru/${slug}</loc>`));
});

test("Внутренние ссылки, якоря, картинки и файлы существуют", () => {
  const base = new URL(url).pathname;
  const ids = Object.fromEntries(
    PAGES.map((s) => [s, new Set([...html(s).matchAll(/ id="([^"]+)"/g)].map((m) => m[1]))]),
  );
  for (const slug of PAGES) {
    const h = html(slug);
    for (const [, href] of h.matchAll(/<a [^>]*href="([^"]+)"/g)) {
      if (/^(https?:|mailto:|tel:)/.test(href)) continue;
      const u = new URL(href, url + slug);
      const to = u.pathname.slice(base.length);
      assert.ok(to in ids, `${slug}: ссылка в никуда ${href}`);
      if (u.hash) assert.ok(ids[to].has(u.hash.slice(1)), `${slug}: нет якоря ${href}`);
    }
    for (const [, src] of h.matchAll(/ (?:src|poster)="(\/[^"]+)"/g)) {
      const file = path.join(dist, decodeURI(src).slice(base.length - 1));
      assert.ok(fs.existsSync(file), `${slug}: нет файла ${src}`);
    }
    for (const [img] of h.matchAll(/<img [^>]*>/g))
      assert.ok(/ alt="/.test(img), `нет alt: ${img}`);
  }
});

test("Кнопки Telegram ведут к Юре, у каждой готовое сообщение", () => {
  for (const slug of PAGES) {
    const links = [
      ...html(slug).matchAll(/<a [^>]*href="(https:\/\/t\.me\/yurabarinov[^"]*)"[^>]*>/g),
    ];
    assert.ok(links.length >= 3, `${slug}: мало кнопок Telegram`);
    let ready = 0;
    for (const [tag, href] of links) {
      assert.ok(/rel="[^"]*noopener/.test(tag), `${slug}: нет noopener`);
      const text = new URL(href.replace(/&amp;/g, "&")).searchParams.get("text");
      if (text) (assert.ok(text.length > 15 && !/undefined/.test(text)), ready++);
    }
    assert.ok(ready >= 3, `${slug}: кнопки без готового текста`);
  }
});

test("Пометки: Instagram со звёздочкой, иностранные агенты с двумя", () => {
  for (const slug of PAGES) {
    const text = html(slug)
      .replace(/<script[\s\S]*?<\/script>/g, "")
      .replace(/<!-- -->/g, "")
      .replace(/<[^>]+>/g, "\n");
    for (const m of text.matchAll(/(Эйдельман|Казанцева)(?!\*\*)[^\n]{0,40}/g))
      assert.ok(/внесены Минюстом/.test(m[0]), `${slug}: нет пометки «${m[0]}»`);
    for (const m of text.matchAll(/Instagram(?!\*)[^\n]{0,40}/g))
      assert.ok(/принадлежит/.test(m[0]), `${slug}: нет пометки «${m[0]}»`);
  }
});

test("Без JavaScript весь текст виден", async () => {
  const page = await open("", { js: false });
  for (const sel of ["h1", "#vorontsov", "#gogunsky", "#services", "#works", "#faq", "#contact"]) {
    const el = page.locator(sel).first();
    assert.ok(await el.isVisible(), `не видно ${sel}`);
    assert.equal(await el.evaluate((e) => getComputedStyle(e).opacity), "1");
  }
  await page.done();
});

for (const width of [320, 375, 430, 768, 1280, 1920])
  test(`Ширина ${width}: ничего не вылезает за экран, нет ошибок`, async () => {
    const size = { width, height: 800 };
    await Promise.all(
      PAGES.map(async (slug) => {
        const page = await open(slug, { size, phone: width < 1000 });
        const wide = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        assert.ok(wide <= 0, `/${slug}: лишняя ширина ${wide}px`);
        assert.deepEqual(page.errors, [], `/${slug}`);
        await page.done();
      }),
    );
  });

test("Меню на телефоне открывается, закрывается по Escape и ведёт к разделу", async () => {
  const page = await open("", { size: PHONE });
  await page.click(".burger");
  assert.ok(await page.locator("#menu").isVisible());
  await page.keyboard.press("Escape");
  assert.ok(!(await page.locator("#menu").isVisible()));
  await page.click(".burger");
  await page.click('#menu a[href$="#reviews"]');
  await settle(page);
  assert.ok(!(await page.locator("#menu").isVisible()));
  const top = await page.locator("#reviews").evaluate((e) => e.getBoundingClientRect().top);
  assert.ok(top > -120 && top < 200, `раздел не под шапкой: ${top}`);
  await page.done();
});

test("Ссылка на кейс и на закрытую карточку приводит куда надо", async () => {
  const id = html("").match(/<details[^>]* id="([^"]+)"/)?.[1];
  assert.ok(id, "на главной нет карточек с якорем");
  const check = async (hash) => {
    const page = await open("#" + hash);
    await settle(page);
    const el = page.locator("#" + hash);
    // Плавная прокрутка на загруженном компьютере может начаться не сразу
    await page
      .waitForFunction((h) => {
        const top = document.getElementById(h).getBoundingClientRect().top;
        return top > -60 && top < 420;
      }, hash)
      .catch(() => assert.fail(`#${hash}: страница не дошла до кейса`));
    if (hash === id) assert.ok(await el.evaluate((e) => e.open), `#${id} не раскрылся`);
    await page.done();
  };
  await Promise.all(["gogunsky", "butuzov", "vorontsov", id].map(check));
});

test("Раскрывающиеся блоки: подробности кейса, услуги по одной", async () => {
  const page = await open("");
  const more = page.locator("#vorontsov .case-more");
  await more.locator("summary").click();
  await page.waitForTimeout(600);
  assert.ok(await more.locator(".case-more-body").isVisible());
  const cards = page.locator(".service");
  await cards.nth(0).locator("summary").click();
  await page.waitForTimeout(700);
  await cards.nth(1).locator("summary").click();
  await page.waitForTimeout(700);
  const state = await cards.evaluateAll((l) => l.map((e) => e.open));
  assert.deepEqual(state.slice(0, 2), [false, true]);
  await page.done();
});

for (const [name, size] of [
  ["телефон", PHONE],
  ["компьютер", DESK],
])
  test(`Плеер, ${name}: видео грузится только по нажатию, листается, закрывается на том же месте`, async () => {
    const page = await open("", { size });
    const media = () =>
      page.requests.filter((r) => /\.mp4|vk\.com|youtube/.test(r) && !/\/loops\//.test(r));
    // Хранилище своих копий «недоступно»: следующий ролик должен сам перейти на VK
    await page.route(/\/own-video\//, (r) => r.abort());
    const thumb = page.locator('#works .film button[aria-label*="роль Кузи"]');
    await thumb.evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" }));
    const y = await settle(page);
    assert.deepEqual(media(), [], "видео запрошено до нажатия");
    await thumb.evaluate((e) => e.click());
    await page.waitForFunction(() => document.querySelector(".viewer video")?.currentTime > 0.3);
    assert.ok(media().some((r) => r.endsWith(".mp4")));
    assert.ok(await page.evaluate(() => document.documentElement.classList.contains("viewing")));

    // Ничего не лежит поверх ролика, фон сплошной чёрный
    const over = await page.evaluate(() => {
      const box = document.querySelector(".viewer-frame");
      const f = box.getBoundingClientRect();
      return [...document.querySelectorAll(".viewer button, .viewer p")]
        .filter((e) => !box.contains(e))
        .filter((e) => {
          const r = e.getBoundingClientRect();
          return (
            r.left < f.right - 1 &&
            r.right > f.left + 1 &&
            r.top < f.bottom - 1 &&
            r.bottom > f.top + 1
          );
        }).length;
    });
    assert.equal(over, 0, "кнопки перекрывают ролик");
    const bg = await page.locator(".viewer").evaluate((e) => getComputedStyle(e).backgroundColor);
    assert.equal(bg, "rgb(0, 0, 0)");

    await page.click(".viewer-arrow.next");
    await page.waitForSelector(".viewer iframe");
    assert.match(await page.locator(".viewer-bar").innerText(), /^4 из/);
    await page.keyboard.press("Escape");
    await page.waitForSelector(".viewer", { state: "detached" });
    assert.ok(Math.abs((await settle(page)) - y) < 3, "страница уехала");

    // Кнопка «Назад» закрывает ролик, а не страницу
    await thumb.evaluate((e) => e.click());
    await page.waitForSelector(".viewer");
    await page.goBack();
    await page.waitForSelector(".viewer", { state: "detached" });
    assert.ok(Math.abs((await settle(page)) - y) < 3, "страница уехала после «Назад»");
    assert.ok(!(await page.evaluate(() => document.documentElement.classList.contains("viewing"))));
    assert.deepEqual(page.errors, []);
    await page.done();
  });

test("В собранном сайте нет того, что решили не публиковать", () => {
  const files = fs
    .readdirSync(dist, { recursive: true })
    .map(String)
    .filter((f) => /\.(html|js|xml|txt)$/.test(f));
  assert.ok(files.length > 6);
  for (const f of files) {
    const t = fs.readFileSync(path.join(dist, f), "utf8");
    for (const bad of [
      /30\+[^<"]{0,12}сценари/,
      /точк[аи] [АБ][^а-яё]/,
      /★/,
      /t\.me\/\+/,
      /pavel-butuzov-instagram/,
    ])
      assert.doesNotMatch(t, bad, `${f}: ${bad}`);
    if (f.endsWith(".html")) {
      const text = t.replace(/<(script|style)[\s\S]*?<\/\1>/g, "").replace(/<[^>]+>/g, " ");
      assert.doesNotMatch(text, /[–—]/, `${f}: длинное тире`);
      assert.doesNotMatch(text, /\+7[\s(\d]{9,}/, `${f}: номер телефона`);
    }
  }
});

/** Подпись у курсора видна человеку? */
const label = (page) =>
  page.evaluate(() => {
    const box = document.querySelector(".cursor-label");
    const tag = box.firstElementChild;
    const shown = getComputedStyle(box).display !== "none" && +getComputedStyle(tag).opacity > 0.02;
    return shown ? tag.textContent : "";
  });

// Раньше «Смотреть» пропадало только при движении мыши и оставалось висеть поверх ролика
for (const [text, slug, selector] of [
  ["Смотреть", "", "#works .film button.active"],
  ["Смотреть", "", "#butuzov .said-video button"],
  ["Увеличить", "", "#vorontsov .proof button"],
  ["Увеличить", "", ".kwork button"],
])
  test(`Подпись «${text}» не остаётся поверх просмотра, мышь неподвижна: ${selector}`, async () => {
    const page = await open(slug);
    const thumb = page.locator(selector).first();
    await thumb.evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" }));
    await settle(page);
    const b = await thumb.boundingBox();
    await page.mouse.move(b.x + b.width / 2 - 9, b.y + b.height / 2);
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
    await page.waitForTimeout(400);
    assert.equal(await label(page), text, "подпись не появилась при наведении");

    // Дальше мышь не двигаем вообще
    const clean = async (when) => assert.equal(await label(page), "", when);
    await page.mouse.down();
    await page.mouse.up();
    await page.waitForSelector(".viewer");
    await page.waitForTimeout(500);
    await clean("висит после открытия");
    await page.keyboard.press("Space");
    await page.waitForTimeout(200);
    await clean("висит после паузы");
    await page.keyboard.press("ArrowRight");
    await page.waitForTimeout(400);
    await clean("висит после переключения");
    await page.keyboard.press("Escape");
    await page.waitForSelector(".viewer", { state: "detached" });
    await page.waitForTimeout(400);
    await clean("вернулась сама после закрытия");
    await page.mouse.move(b.x + b.width / 2 + 6, b.y + b.height / 2);
    await page.waitForTimeout(400);
    assert.equal(await label(page), text, "после закрытия подпись больше не работает");
    await page.done();
  });

test("Телефон: подписи у курсора нет", async () => {
  const page = await open("", { size: PHONE });
  await page.locator("#works .film button.active").tap();
  await page.waitForSelector(".viewer");
  await page.waitForTimeout(300);
  assert.equal(await label(page), "");
  await page.done();
});

test("Отзывы: стрелки листают, скриншот увеличивается", async () => {
  // На телефоне ленту листают пальцем, стрелки появляются с планшета
  const page = await open("", { size: { width: 768, height: 1024 } });
  const box = page.locator("#reviews");
  await box.evaluate((e) => e.scrollIntoView({ behavior: "instant" }));
  const strip = box.locator(".review-strip");
  await box.locator('button[aria-label="Отзывы: вперёд"]').click();
  await page.waitForTimeout(800);
  assert.ok((await strip.evaluate((e) => e.scrollLeft)) > 40, "лента не сдвинулась");
  await page.locator(".kwork button").first().click();
  await page.waitForSelector(".viewer img");
  await page.done();
});

test("Ленты: после перетаскивания мышью едут плавно, без скачков", async () => {
  const page = await open("", { size: { width: 690, height: 900 } });
  for (const sel of [
    ".review-strip",
    ".kwork-strip",
    "#vorontsov .strip",
    "#gogunsky .strip",
    ".film",
  ])
    for (const dir of [-1, 1]) {
      const el = page.locator(sel).first();
      await el.evaluate((e) => {
        e.scrollIntoView({ block: "center", behavior: "instant" });
        e.scrollLeft = (e.scrollWidth - e.clientWidth) / 2;
      });
      await settle(page);
      await page.waitForTimeout(200);
      const b = await el.boundingBox();
      await page.mouse.move(345, b.y + b.height / 2);
      await page.mouse.down();
      for (let i = 1; i <= 8; i++) {
        await page.mouse.move(345 + dir * i * 13, b.y + b.height / 2);
        await page.waitForTimeout(16);
      }
      await page.mouse.up();
      const xs = await el.evaluate(async (e) => {
        const out = [e.scrollLeft];
        for (const t0 = performance.now(); performance.now() - t0 < 900;) {
          await new Promise((r) => requestAnimationFrame(r));
          out.push(e.scrollLeft);
        }
        return out;
      });
      const steps = xs.slice(1).map((x, i) => x - xs[i]);
      const where = `${sel}, направление ${dir}`;
      const jump = Math.max(...steps.map(Math.abs));
      assert.ok(jump < 90, `${where}: скачок ${jump.toFixed(0)}px за кадр`);
      const back = steps.some((x) => x > 1) && steps.some((x) => x < -1);
      assert.ok(!back, `${where}: лента дёргается туда и обратно`);
      assert.equal(await page.locator(".viewer").count(), 0, `${where}: открылся просмотр`);
    }
  await page.done();
});

test("Отзывы Kwork листаются кнопкой на телефоне и на компьютере", async () => {
  for (const size of [PHONE, DESK, { width: 1920, height: 1080 }]) {
    const page = await open("", { size });
    const next = page.locator('button[aria-label="Отзывы на Kwork: вперёд"]');
    await next.scrollIntoViewIfNeeded();
    await next.click();
    await page.waitForTimeout(900);
    const x = await page.locator(".kwork-strip").evaluate((e) => e.scrollLeft);
    assert.ok(x > 60, `${size.width}: лента не сдвинулась`);
    await page.done();
  }
});

test("Кнопка «На главную» всегда в шапке и возвращает на то же место", async () => {
  for (const size of [PHONE, DESK]) {
    const page = await open("", { size });
    const link = page.locator("a.case-link");
    await link.evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" }));
    const y = await settle(page);
    await link.click();
    await page.waitForURL(/igor-vorontsov/);
    await page.evaluate(() => scrollTo({ top: 3000, behavior: "instant" }));
    await settle(page);
    const back = page.locator(".header .logo-back");
    assert.ok(await back.isVisible());
    assert.ok((await back.boundingBox()).y >= 0, "кнопка уехала вместе со страницей");
    await back.click();
    await page.waitForURL(url);
    await page.waitForTimeout(500);
    assert.ok(Math.abs((await settle(page)) - y) < 60, `${size.width}: вернулись в другое место`);
    await page.done();
  }
});

test("Все люди на главной видны сразу, без раскрытия", async () => {
  const page = await open("", { size: PHONE });
  assert.equal(await page.locator("#clients .person").count(), 23);
  assert.equal(await page.locator("#clients details").count(), 0);
  for (const name of ["Сурдин", "Плужникова", "Казанцева"])
    assert.ok(await page.locator("#clients .folk .person", { hasText: name }).isVisible());
  await page.done();
});

test("Вес: страницы, скрипты и первый экран не толстеют", async () => {
  const gz = (f) => zlib.gzipSync(fs.readFileSync(f)).length / 1024;
  const assets = fs.readdirSync(path.join(dist, "assets"));
  const sum = (ext) =>
    assets.filter((f) => f.endsWith(ext)).reduce((s, f) => s + gz(path.join(dist, "assets", f)), 0);
  assert.ok(sum(".js") < 110, `скрипты ${sum(".js").toFixed(0)} КБ`);
  assert.ok(sum(".css") < 18, `стили ${sum(".css").toFixed(0)} КБ`);
  assert.ok(gz(path.join(dist, "index.html")) < 32, "главная в HTML");

  const page = await open("", { size: PHONE });
  await page.waitForTimeout(800);
  const kb = await page.evaluate(
    () =>
      performance.getEntriesByType("resource").reduce((s, r) => s + r.encodedBodySize, 0) / 1024,
  );
  assert.ok(kb < 1500, `первая загрузка ${kb.toFixed(0)} КБ`);
  await page.done();
});

for (const [name, size] of [
  ["телефон", PHONE],
  ["компьютер", DESK],
])
  test(`Движение, ${name}: всё прилетело на место, график дорос`, async () => {
    const page = await open("", { size });
    const end = await page.evaluate(async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * 0.6) {
        scrollTo({ top: y, behavior: "instant" });
        await new Promise((r) => setTimeout(r, 90));
      }
      await new Promise((r) => setTimeout(r, 2000));
      const shown = (e) => !e.closest("details:not([open])") && e.getBoundingClientRect().width;
      return {
        hidden: [...document.querySelectorAll("[data-fly]")]
          .filter(shown)
          .map((e) => e.outerHTML.slice(0, 90)),
        dim: document.querySelectorAll(".dim .w:not(.lit)").length,
        num: document.querySelector(".col.to .num").textContent,
        gap: Math.abs(
          document.querySelector(".col.to i").getBoundingClientRect().bottom -
            document.querySelector(".plot").getBoundingClientRect().bottom,
        ),
      };
    });
    assert.deepEqual(end.hidden, [], "карточки остались невидимыми");
    assert.equal(end.dim, 0, "цитата осталась тусклой");
    assert.equal(end.num, "730+ тыс.");
    assert.ok(end.gap < 2, `столбец не стоит на нуле: ${end.gap}px`);
    assert.deepEqual(page.errors, []);
    await page.done();
  });

test("Уменьшить движение: ничего не прячется и не летает", async () => {
  const page = await open("");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  await page.waitForTimeout(500);
  assert.equal(await page.locator("[data-fly], .sparks.on, .dim, .loop").count(), 0);
  assert.equal(await page.locator(".col.to .num").textContent(), "730+ тыс.");
  await page.done();
});

test("График Воронцова: остановились на полпути, всё равно дорастает до 730+", async () => {
  const page = await open("", { size: PHONE });
  // Скрипт включился и шрифт загрузился: дальше страница не сдвигается
  await page.waitForFunction(
    () => document.querySelector(".col.to").style.getPropertyValue("--g") === "0",
  );
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => {
    const p = document.querySelector(".plot").getBoundingClientRect();
    scrollTo({ top: p.top + scrollY - innerHeight * 0.7, behavior: "instant" });
  });
  // Больше не прокручиваем: столбец обязан дорасти сам и там остаться
  const num = () => page.locator(".col.to .num").textContent();
  await page.waitForFunction(() => document.querySelector(".col.to.grown"), null, {
    timeout: 6000,
  });
  assert.equal(await num(), "730+ тыс.");
  await page.waitForTimeout(500);
  assert.equal(await num(), "730+ тыс.");
  await page.done();
});

test("Шапка: кнопка «Обсудить проект», меню не сплющено", async () => {
  for (const width of [320, 360, 390, 768, 1010, 1366])
    for (const slug of ["", "cases/igor-vorontsov/"]) {
      const page = await open(slug, { size: { width, height: 740 }, phone: width < 1000 });
      assert.equal((await page.locator(".header-cta").textContent()).trim(), "Обсудить проект");
      const boxes = await page.evaluate(() =>
        [...document.querySelectorAll(".header-row > *")]
          .map((e) => ({ c: e.className, l: e.getBoundingClientRect() }))
          .filter((x) => x.l.width)
          .map((x) => ({ c: x.c, left: x.l.left, right: x.l.right, w: x.l.width })),
      );
      boxes.slice(1).forEach((b, i) => assert.ok(b.left >= boxes[i].right, `${width}: наезжает`));
      assert.ok(
        await page.locator(".header-cta .icon").isVisible(),
        `${width}: нет значка Telegram`,
      );
      const burger = boxes.find((b) => b.c === "burger");
      if (burger) assert.ok(burger.w >= 40, `${width}: меню ${burger.w}px`);
      assert.ok(boxes.at(-1).right <= width, `${width}: вылезает`);
      await page.done();
    }
});
