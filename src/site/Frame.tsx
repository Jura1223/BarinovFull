import { useEffect, useRef, useState, type ReactNode } from "react";
import { contacts, drafts, finalCta, agentNote, metaNote } from "@/content/site";
import { settings } from "@/content/settings";
import { track } from "@/lib/analytics";
import { useReveal } from "@/lib/fx";
import { href } from "@/lib/paths";
import { ViewerProvider } from "./Viewer";
import { contactLinks, Icon, TgButton } from "./ui";

const nav = [
  { label: "Клиенты", to: "/#clients" },
  { label: "Кейсы", to: "/#cases" },
  { label: "Видео", to: "/#works" },
  { label: "Услуги", to: "/#services" },
  { label: "Отзывы", to: "/#reviews" },
  { label: "Обо мне", to: "/about/" },
];

/** Общий каркас всех страниц: шапка, контакты, подвал, липкая кнопка, просмотрщик. */
export function Frame({ slug, children, contactDraft }: { slug: string; children: ReactNode; contactDraft?: string }) {
  useReveal();
  useHashInDetails();
  useSmoothDetails();
  useGlow();
  return (
    <ViewerProvider>
      <a className="skip" href="#main">
        К содержанию
      </a>
      <Header slug={slug} />
      <main id="main">{children}</main>
      <Contact draft={contactDraft} />
      <Footer slug={slug} />
      <Sticky home={slug === ""} />
      <CursorLabel />
    </ViewerProvider>
  );
}

/** Ссылка на проект внутри свёрнутого списка: раскрываем список и прокручиваем к проекту. */
function useHashInDetails() {
  useEffect(() => {
    const reveal = () => {
      const el = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
      const box = el && el.closest("details");
      if (el && box && !box.open) {
        box.open = true;
        requestAnimationFrame(() => el.scrollIntoView());
      }
    };
    reveal();
    addEventListener("hashchange", reveal);
    return () => removeEventListener("hashchange", reveal);
  }, []);
}

function Header({ slug }: { slug: string }) {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const bar = useRef<HTMLSpanElement>(null);
  const burger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let raf = 0;
    const paint = () => {
      raf = 0;
      setSolid(scrollY > 24);
      const max = document.documentElement.scrollHeight - innerHeight;
      if (bar.current) bar.current.style.transform = `translateX(${((max > 0 ? scrollY / max : 0) * 100 - 100).toFixed(2)}%)`;
    };
    const on = () => (raf ||= requestAnimationFrame(paint));
    paint();
    addEventListener("scroll", on, { passive: true });
    return () => {
      removeEventListener("scroll", on);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      burger.current?.focus();
    };
    const onWide = () => innerWidth >= 1000 && setOpen(false);
    addEventListener("keydown", onKey);
    addEventListener("resize", onWide);
    return () => {
      document.documentElement.style.overflow = "";
      removeEventListener("keydown", onKey);
      removeEventListener("resize", onWide);
    };
  }, [open]);

  return (
    <header className={`header ${solid || open ? "solid" : ""}`}>
      <div className="rail header-row">
        <a href={href("/")} className="logo" aria-label="Юра Баринов, контент-продюсер, на главную">
          Юра Баринов
          <small>контент-продюсер</small>
        </a>
        <nav className="nav" aria-label="Разделы сайта">
          {nav.map((n) => (
            <a key={n.to} href={href(n.to)} aria-current={n.to === `/${slug}/` ? "page" : undefined}>
              {n.label}
            </a>
          ))}
        </nav>
        <TgButton goal="tg_header" draft={drafts.project} kind="ghost" className="header-cta">
          Обсудить проект
        </TgButton>
        <button ref={burger} type="button" className="burger" aria-expanded={open} aria-controls="menu" aria-label={open ? "Закрыть меню" : "Открыть меню"} onClick={() => setOpen((v) => !v)}>
          <i />
          <i />
        </button>
      </div>
      <span className="progress" aria-hidden>
        <span ref={bar} />
      </span>
      <div id="menu" className="menu" hidden={!open}>
        <nav aria-label="Меню">
          {[...nav, { label: "Контакты", to: "#contact" }].map((n) => (
            <a key={n.to} href={href(n.to)} onClick={() => setOpen(false)}>
              {n.label}
            </a>
          ))}
        </nav>
        <TgButton goal="tg_header" detail="menu" draft={drafts.project}>
          Обсудить проект
        </TgButton>
      </div>
    </header>
  );
}

function Contact({ draft = drafts.project }: { draft?: string }) {
  return (
    <section id="contact" className="contact">
      <div className="rail contact-grid">
        <div className="contact-text">
          <h2 className="t1">{finalCta.title}</h2>
          <p>{finalCta.sub}</p>
          <TgButton goal="tg_contacts" detail="button" draft={draft} className="dark">
            Написать в Telegram
          </TgButton>
          <ul className="contact-links">
            {contactLinks.map((c) => (
              <li key={c.label}>
                <a href={c.href} {...(c.icon === "mail" ? {} : { target: "_blank", rel: "noopener noreferrer" })} onClick={() => track(c.goal)}>
                  <Icon name={c.icon} />
                  <span>
                    <small>{c.label}</small>
                    {c.value}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <picture>
          <source type="image/avif" srcSet="/images/site/portrait-cta.avif" />
          <img src="/images/site/portrait-cta.webp" alt="Юрий Баринов, контент-продюсер" width={878} height={1195} loading="lazy" decoding="async" />
        </picture>
      </div>
    </section>
  );
}

function Footer({ slug }: { slug: string }) {
  const links = [
    { to: "/prodyusirovanie/", label: "Продюсирование" },
    { to: "/kontent-strategiya/", label: "Контент-стратегия" },
    { to: "/scenarii-i-montazh/", label: "Сценарии и монтаж" },
    { to: "/about/", label: "Обо мне и проектах" },
  ];
  return (
    <footer className="footer">
      <div className="rail footer-grid">
        <p className="footer-name">Юрий Баринов, контент-продюсер и режиссёр монтажа</p>
        <nav aria-label="Страницы сайта">
          {links.map((l) => (
            <a key={l.to} href={href(l.to)} aria-current={l.to === `/${slug}/` ? "page" : undefined}>
              {l.label}
            </a>
          ))}
          <a href={contacts.channel} target="_blank" rel="noopener noreferrer">
            Telegram-канал с работами
          </a>
        </nav>
        <p className="fine">
          {metaNote}
          <br />
          {agentNote}
        </p>
        {settings.metrikaId && <p className="fine">Сайт использует Яндекс Метрику и файлы cookie, чтобы считать посещения.</p>}
      </div>
    </footer>
  );
}

/** Липкая панель на телефоне. Прячется на первом экране и у контактов. */
function Sticky({ home }: { home: boolean }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    let atContact = false;
    const paint = () => setOn(scrollY > innerHeight * 0.75 && !atContact);
    const io = new IntersectionObserver(([e]) => {
      atContact = e.isIntersecting;
      paint();
    });
    const el = document.getElementById("contact");
    if (el) io.observe(el);
    addEventListener("scroll", paint, { passive: true });
    return () => {
      io.disconnect();
      removeEventListener("scroll", paint);
    };
  }, []);
  return (
    <div className={`sticky ${on ? "on" : ""}`} inert={!on}>
      <TgButton goal="tg_sticky" draft={drafts.project}>
        Написать в Telegram
      </TgButton>
      {home ? (
        <a className="btn line" href="#works" aria-label="Смотреть видеоработы">
          <Icon name="play" />
          <span>Видео</span>
        </a>
      ) : (
        <BackHome className="btn line" short />
      )}
    </div>
  );
}

/** Подпись у курсора: «Смотреть», «Увеличить»… Текст берётся из data-cursor. Сам курсор-стрелка задан в стилях, поэтому не отстаёт от мыши. */
function CursorLabel() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const el = ref.current!;
    let text = "";
    const move = (e: PointerEvent) => {
      const t = (e.target as Element).closest?.<HTMLElement>("[data-cursor]")?.dataset.cursor ?? "";
      if (t) {
        const flip = e.clientX > innerWidth - 190;
        el.style.transform = `translate3d(${e.clientX + (flip ? -14 : 20)}px,${e.clientY + 20}px,0)${flip ? " translateX(-100%)" : ""}`;
      }
      if (t === text) return;
      text = t;
      if (t) el.firstElementChild!.textContent = t;
      el.classList.toggle("on", Boolean(t));
    };
    const hide = () => {
      text = "";
      el.classList.remove("on");
    };
    addEventListener("pointermove", move, { passive: true });
    addEventListener("scroll", hide, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    return () => {
      removeEventListener("pointermove", move);
      removeEventListener("scroll", hide);
      document.documentElement.removeEventListener("pointerleave", hide);
    };
  }, []);
  return (
    <div ref={ref} className="cursor-label" aria-hidden>
      <span />
    </div>
  );
}

/** Возврат на главную. Если человек пришёл с неё, возвращаем ровно туда, где он был. */
export function BackHome({ className = "back", short = false }: { className?: string; short?: boolean }) {
  return (
    <a
      className={className}
      href={href("/")}
      onClick={(e) => {
        if (e.ctrlKey || e.metaKey || e.shiftKey || !document.referrer || history.length < 2) return;
        const from = new URL(document.referrer);
        if (from.origin !== location.origin || from.pathname !== new URL(href("/"), location.href).pathname) return;
        e.preventDefault();
        history.back();
      }}
    >
      <Icon name="left" />
      <span>{short ? "На главную" : "Вернуться на главную"}</span>
    </a>
  );
}

/** Списки <details> раскрываются и закрываются плавно. В одной группе (data-group) открыт только один. */
function useSmoothDetails() {
  useEffect(() => {
    if (!document.documentElement.classList.contains("fx")) return;
    const running = new WeakMap<HTMLDetailsElement, Animation>();
    const slide = (d: HTMLDetailsElement, open: boolean) => {
      const from = d.offsetHeight;
      running.get(d)?.cancel();
      d.classList.toggle("closing", !open);
      if (open) d.open = true;
      const frame = d.offsetHeight - d.clientHeight;
      const to = open ? d.offsetHeight : (d.firstElementChild as HTMLElement).offsetHeight + frame;
      d.style.overflow = "clip";
      const a = d.animate({ height: [`${from}px`, `${to}px`] }, { duration: Math.min(620, 320 + Math.abs(to - from) * 0.35), easing: "cubic-bezier(.3,.7,.1,1)" });
      running.set(d, a);
      a.onfinish = () => {
        if (!open) d.open = false;
        d.classList.remove("closing");
        d.style.overflow = "";
        running.delete(d);
      };
    };
    const click = (e: MouseEvent) => {
      const sum = (e.target as Element).closest?.("summary");
      const d = sum?.parentElement as HTMLDetailsElement | undefined;
      if (!d) return;
      e.preventDefault();
      const open = !d.open || d.classList.contains("closing");
      if (open && d.dataset.group) d.parentElement!.querySelectorAll<HTMLDetailsElement>(`details[data-group="${d.dataset.group}"][open]`).forEach((o) => o !== d && slide(o, false));
      slide(d, open);
    };
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, []);
}

/** Мягкий свет под курсором на карточках .glow */
function useGlow() {
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      const c = (e.target as Element).closest?.<HTMLElement>(".glow");
      if (!c) return;
      const r = c.getBoundingClientRect();
      c.style.setProperty("--mx", `${e.clientX - r.left}px`);
      c.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, []);
}
