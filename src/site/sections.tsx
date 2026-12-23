import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  alsoWorked,
  brands,
  butuzov,
  clients,
  drafts,
  extraServices,
  gogunsky,
  process,
  projects,
  reviews,
  services,
  vorontsov,
  works,
  type MainCase,
  type Project,
  type QA,
  type Review,
} from "@/content/site";
import { settings } from "@/content/settings";
import { track } from "@/lib/analytics";
import { href } from "@/lib/paths";
import type { Slide } from "./Viewer";
import { Icon, Img, Out, Shot, TgButton, Thumb, VoicePlayer } from "./ui";

/* ---------- С кем я работал ---------- */

export function Clients() {
  return (
    <section id="clients" className="block clients">
      <div className="rail">
        <h2 className="t1 rv">С кем я работал</h2>
        <ul className="cast">
          {clients.map((c) => {
            const out = c.href?.startsWith("http");
            const body = (
              <>
                <Img src={c.photo} alt={`${c.name}, ${c.role}`} style={{ objectPosition: c.pos } as CSSProperties} />
                <span className="cast-text">
                  <b className="name">{c.name}</b>
                  <span>{c.role}</span>
                  {c.subs && <strong>{c.subs}</strong>}
                  <em>{c.did}</em>
                </span>
              </>
            );
            return (
              <li key={c.name} className={`rv ${c.big ? "big" : ""}`}>
                {c.href ? (
                  <a className="glow" href={c.href} data-cursor={out ? "Открыть профиль" : "К проекту"} {...(out ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                    {body}
                  </a>
                ) : (
                  <div className="glow">{body}</div>
                )}
              </li>
            );
          })}
        </ul>
        <Brands />
      </div>
    </section>
  );
}

export function Brands() {
  return (
    <div className="brands">
      <h3 className="t3 rv">{brands.title}</h3>
      <ul className="logos rv">
        {brands.items.map((b) => (
          <li key={b.name} className="glow">
            {b.logo && <img src={b.logo} alt={b.full ? b.name : ""} loading="lazy" decoding="async" className={b.full ? "full" : ""} />}
            {!b.full && <span className={b.wordmark ? "wordmark" : ""}>{b.name}</span>}
          </li>
        ))}
      </ul>
      <p className="muted brands-note">{brands.note}</p>
      <h3 className="t3 rv">{alsoWorked.title}</h3>
      <ul className="chips rv">
        {alsoWorked.names.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- Главные кейсы ---------- */

function CaseHead({ c }: { c: MainCase }) {
  return (
    <header className="case-head">
      <p className="pill">{c.kind}</p>
      <h3 className="name">{c.name}</h3>
      <p className="muted">{c.role}</p>
    </header>
  );
}

function Story({ c }: { c: MainCase }) {
  return (
    <div className="story rv">
      {c.story!.map((t) => (
        <p key={t}>{t}</p>
      ))}
    </div>
  );
}

function Tiles({ c }: { c: MainCase }) {
  return (
    <ul className="tiles rv">
      {c.tiles!.map((t) => (
        <li key={t.label} className="card glow">
          <b className="num">{t.value}</b>
          <span>{t.label}</span>
        </li>
      ))}
    </ul>
  );
}

/** Было и стало рядом, между ними стрелка. */
function BeforeAfter({ c }: { c: MainCase }) {
  return (
    <div className="ba rv">
      <div className="card was">
        <h4>Было</h4>
        <ul>{c.before!.map((i) => <li key={i}>{i}</li>)}</ul>
      </div>
      <span className="ba-arrow" aria-hidden>
        <Icon name="right" />
      </span>
      <div className="card now glow">
        <h4>Стало</h4>
        <ul>{c.result!.map((i) => <li key={i}>{i}</li>)}</ul>
      </div>
    </div>
  );
}

function Done({ c }: { c: MainCase }) {
  return (
    <div className="card done rv">
      <h4>Что я сделал</h4>
      <ul className="ticks">{c.done!.map((i) => <li key={i}>{i}</li>)}</ul>
    </div>
  );
}

const proofs: Slide[] = [
  { image: "/images/cases/vorontsov-before.webp", title: "Профиль Игоря Воронцова до работы: 15,1 тысячи подписчиков", ratio: "818/390" },
  { image: "/images/cases/vorontsov-after.webp", title: "Профиль Игоря Воронцова после: 733 тысячи подписчиков", ratio: "812/594" },
];

/** Рост подписчиков: два столбца в одном масштабе. Число справа досчитывает, пока столбец растёт. */
function Growth() {
  const box = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = box.current!;
    if (!document.documentElement.classList.contains("fx")) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        el.classList.add("in");
        const t0 = performance.now();
        const step = (t: number) => {
          const k = Math.min(1, (t - t0) / 1900);
          const v = 15 + 715 * (1 - Math.pow(1 - k, 3));
          if (num.current) num.current.textContent = `${Math.round(v)}${k === 1 ? "+" : ""}`;
          if (k < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div className="card growth" ref={box}>
      <p className="growth-say">
        Начали с <b>15 тысяч</b> подписчиков, а через год стало <b>больше 730 тысяч</b>
      </p>
      <div className="bars">
        <div className="bar from">
          <b className="num">
            15 <small>тысяч</small>
          </b>
          <i style={{ height: "2.05%" }} />
          <span>Было</span>
        </div>
        <div className="bar-mid" aria-hidden>
          <svg viewBox="0 0 120 200" preserveAspectRatio="none">
            <path d="M4 190 C60 186 76 120 112 14" pathLength="1" />
          </svg>
          <span>за год</span>
        </div>
        <div className="bar to">
          <b className="num">
            <span ref={num}>730+</span> <small>тысяч</small>
          </b>
          <i />
          <span>Стало</span>
        </div>
      </div>
      <p className="muted growth-note">Это только Instagram*. Рост в 48 раз за год, без рекламы и таргета.</p>
      <div className="proof">
        {proofs.map((p, i) => "image" in p && (
          <figure key={p.image}>
            <Shot src={p.image} alt={p.title} ratio={p.ratio} list={proofs} />
            <figcaption>{i ? "После: 733 тыс." : "До: 15,1 тыс."}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

export function Cases() {
  const v = vorontsov;
  const g = gogunsky;
  const b = butuzov;
  const vv = [v.review!, ...(v.caseVideo ? [v.caseVideo] : [])];
  const bv = [b.review!, ...(b.caseVideo ? [b.caseVideo] : [])];
  return (
    <section id="cases" className="block cases">
      <div className="rail">
        <h2 className="t1 rv">Кейсы</h2>

        <article id={v.id} className="case">
          <CaseHead c={v} />
          <Story c={v} />
          <div className="case-top">
            <Growth />
            <div className="case-media">
              {vv.map((x) => (
                <figure key={x.title}>
                  <Thumb video={x} list={vv} place="case_vorontsov" className="tall" />
                  <figcaption>{x === v.review ? "Видеоотзыв Игоря" : "Видеокейс"}</figcaption>
                </figure>
              ))}
            </div>
          </div>
          <Tiles c={v} />
          <BeforeAfter c={v} />
          <Done c={v} />
          <h4 className="sub">Ролики Игоря</h4>
          <div className="strip">
            {v.videos!.map((x) => (
              <Thumb key={x.title} video={x} list={v.videos} place="case_vorontsov" />
            ))}
          </div>
        </article>

        <article id={g.id} className="case case-g">
          <div className="case-top flip">
            <div className="case-photo rv">
              <Img src="/images/people/gogunsky-case.webp" alt="Виталий Гогунский, артист" />
              <CaseHead c={g} />
            </div>
            <div className="case-side">
              <Tiles c={g} />
              <div className="card reels rv">
                <h4>{g.linksTitle}</h4>
                <ul>
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <a href={l.href} target="_blank" rel="noopener noreferrer" data-cursor="Смотреть">
                        <span className="round solid" aria-hidden>
                          <Icon name="play" />
                        </span>
                        <span>
                          <b>{l.label}</b>
                          <small>Смотреть в Instagram*</small>
                        </span>
                        <Icon name="out" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <BeforeAfter c={g} />
          <Done c={g} />
        </article>

        <article id={b.id} className="case case-b">
          <CaseHead c={b} />
          <Story c={b} />
          <div className="price rv" role="group" aria-label={`Стоимость консультации выросла с ${b.from} до ${b.to}`}>
            <div className="card">
              <small>Точка А: консультация стоила</small>
              <b className="num">{b.from}</b>
            </div>
            <span className="ba-arrow" aria-hidden>
              <Icon name="right" />
            </span>
            <div className="card now glow">
              <small>Точка Б: консультация стоит</small>
              <b className="num">{b.to}</b>
            </div>
          </div>
          <BeforeAfter c={b} />
          <Done c={b} />
          <div className="case-b-media">
            <figure className="proof-shot">
              <Shot src="/images/cases/pavel-butuzov-instagram.webp" alt="Instagram Павла Бутузова: 148 тысяч подписчиков, подписан arsenmarkaryan" ratio="1200/984" />
              <figcaption>После нашей работы на аккаунт подписался Арсен Маркарян</figcaption>
            </figure>
            {bv.map((x) => (
              <figure key={x.title}>
                <Thumb video={x} list={bv} place="case_butuzov" className="tall" />
                <figcaption>{x === b.review ? "Видеоотзыв Павла" : "Видеокейс"}</figcaption>
              </figure>
            ))}
            {b.videos!.map((x) => (
              <figure key={x.title}>
                <Thumb video={x} list={b.videos} place="case_butuzov" className="tall" />
                <figcaption>{x.title.split(", ")[1]}</figcaption>
              </figure>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}

/* ---------- Форматы сотрудничества ---------- */

export function Services() {
  const [main, ...rest] = services;
  return (
    <section id="services" className="block services">
      <div className="rail">
        <h2 className="t1 rv">Форматы сотрудничества</h2>
        <div className="service-main">
          <div>
            <h3 className="t1">{main.title}</h3>
            <p className="lead">{main.short}</p>
            <div className="case-cta">
              <TgButton goal="tg_service" detail={main.goal} draft={main.draft}>
                {main.cta}
              </TgButton>
              <a className="btn line" href={href(main.page!)}>
                Подробнее об услуге
              </a>
            </div>
          </div>
          <ul className="ticks">
            {main.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </div>
        <div className="service-list">
          {rest.map((s) => (
            <details key={s.id} id={s.id} className="service" data-group="service">
              <summary>
                <h3 className="t3">{s.title}</h3>
                <p>{s.short}</p>
                <i className="plus" aria-hidden />
              </summary>
              <div className="service-body">
                <ul className="ticks">
                  {s.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
                <div className="case-cta">
                  <TgButton goal="tg_service" detail={s.goal} draft={s.draft}>
                    {s.cta}
                  </TgButton>
                  {s.page && (
                    <a className="btn line" href={href(s.page)}>
                      Подробнее об услуге
                    </a>
                  )}
                </div>
              </div>
            </details>
          ))}
        </div>
        <p className="extra">{extraServices}</p>
      </div>
    </section>
  );
}

/* ---------- Дополнительные результаты ---------- */

function ProjectCard({ p, full = false }: { p: Project; full?: boolean }) {
  return (
    <article id={p.id} className={`project card glow ${p.videos ? "wide" : ""} ${p.shot?.ratio === "640/360" ? "flat" : ""}`}>
      <div className="project-media">
        {p.videos ? p.videos.map((v) => <Thumb key={v.title} video={v} list={p.videos} place={`project_${p.id}`} />) : p.shot && <Shot src={p.shot.src} alt={p.shot.alt} ratio={p.shot.ratio} />}
      </div>
      <div className="project-text">
        <p className="project-num">
          <b className="num">{p.metric}</b>
          <span>{p.caption}</span>
        </p>
        <h3 className="name">{p.name}</h3>
        <p className="muted">
          {p.role}. {p.kind}
        </p>
        <ul className="ticks">
          {p.points.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        {p.quote && <blockquote>«{p.quote}»</blockquote>}
        {p.voice && <VoicePlayer voice={p.voice} name={p.name} />}
        {p.stat && (
          <p className="stat">
            <Img src={p.stat.src} alt={p.stat.alt} />
          </p>
        )}
        {full && p.extra && (
          <figure className="project-extra">
            <Img src={p.extra.src} alt={p.extra.alt} />
            <figcaption>{p.extra.caption}</figcaption>
          </figure>
        )}
        {p.links && (
          <p className="outs">
            {p.links.map((l) => (
              <Out key={l.href} href={l.href}>
                {l.label}
              </Out>
            ))}
          </p>
        )}
      </div>
    </article>
  );
}

export function Projects({ all = false }: { all?: boolean }) {
  const first = all ? projects : projects.slice(0, 6);
  const rest = all ? [] : projects.slice(6);
  return (
    <section id="projects" className="block projects">
      <div className="rail">
        <h2 className="t1 rv">{all ? "Проекты" : "Ещё результаты"}</h2>
        <div className="project-grid">
          {first.map((p) => (
            <ProjectCard key={p.id} p={p} full={all} />
          ))}
        </div>
        {rest.length > 0 && (
          <details className="all-projects" onToggle={(e) => e.currentTarget.open && track("projects_expand", undefined, "p")}>
            <summary className="btn ghost">
              <span className="when-closed">Показать все проекты</span>
              <span className="when-open">Свернуть</span>
            </summary>
            <div className="project-grid">
              {rest.map((p) => (
                <ProjectCard key={p.id} p={p} />
              ))}
            </div>
          </details>
        )}
      </div>
    </section>
  );
}

/* ---------- Лента: общая механика галереи и отзывов ---------- */

function useStrip(startAt = 0) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = ref.current!;
    const kids = () => [...el.children] as HTMLElement[];
    const mid = (k: HTMLElement) => k.offsetLeft + k.offsetWidth / 2;
    if (startAt) el.scrollLeft = mid(kids()[startAt]) - el.clientWidth / 2;
    let raf = 0;
    const paint = () => {
      raf = 0;
      const c = el.scrollLeft + el.clientWidth / 2;
      let best = 0;
      kids().forEach((k, i, a) => Math.abs(mid(k) - c) < Math.abs(mid(a[best]) - c) && (best = i));
      setActive(best);
    };
    const on = () => (raf ||= requestAnimationFrame(paint));
    paint();
    el.addEventListener("scroll", on, { passive: true });

    // Перетаскивание мышью
    let from = 0;
    let left = 0;
    let moved = 0;
    const down = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button) return;
      from = e.clientX;
      left = el.scrollLeft;
      moved = 0;
      addEventListener("pointermove", move);
      addEventListener("pointerup", up, { once: true });
    };
    const move = (e: PointerEvent) => {
      moved = Math.abs(e.clientX - from);
      if (moved > 5) el.classList.add("drag");
      el.scrollLeft = left - (e.clientX - from);
    };
    const up = () => {
      removeEventListener("pointermove", move);
      el.classList.remove("drag");
    };
    const click = (e: MouseEvent) => {
      if (moved > 5) {
        e.preventDefault();
        e.stopPropagation();
      }
      moved = 0;
    };
    el.addEventListener("pointerdown", down);
    el.addEventListener("click", click, true);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("scroll", on);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("click", click, true);
      removeEventListener("pointermove", move);
    };
  }, [startAt]);

  const go = (d: number) => {
    const el = ref.current!;
    const k = el.children[Math.min(el.children.length - 1, Math.max(0, active + d))] as HTMLElement;
    el.scrollTo({ left: k.offsetLeft + k.offsetWidth / 2 - el.clientWidth / 2, behavior: "smooth" });
  };
  return { ref, active, go };
}

function Arrows({ go, what }: { go: (d: number) => void; what: string }) {
  return (
    <div className="arrows">
      <button type="button" className="round" onClick={() => go(-1)} aria-label={`${what}: назад`}>
        <Icon name="left" />
      </button>
      <button type="button" className="round" onClick={() => go(1)} aria-label={`${what}: вперёд`}>
        <Icon name="right" />
      </button>
    </div>
  );
}

function useSeen(goal: string) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        track(goal, undefined, "seen");
        io.disconnect();
      },
      { threshold: 0.3 },
    );
    io.observe(ref.current!);
    return () => io.disconnect();
  }, [goal]);
  return ref;
}

/* ---------- Примеры работ: монтажная лента ---------- */

export function Works() {
  const { ref, active, go } = useStrip(2);
  const seen = useSeen("works_view");
  return (
    <section id="works" className="block works" ref={seen}>
      <div className="rail strip-head">
        <h2 className="t1 rv">Примеры работ</h2>
        <p className="muted">Листайте ленту и нажимайте на любой ролик</p>
      </div>
      <div className="timeline">
        <div className="film" ref={ref} tabIndex={0} role="group" aria-label="Лента видеоработ">
          {works.map((v, i) => (
            <Thumb key={v.title} video={v} list={works} place="works" className={`${i === active ? "active" : ""} ${v.ratio === "16/9" ? "wide" : ""}`} />
          ))}
        </div>
        <i className="needle" aria-hidden />
      </div>
      <Arrows go={go} what="Работы" />
    </section>
  );
}

/* ---------- Отзывы ---------- */

const shots: Slide[] = reviews.flatMap((r) => (r.type === "shot" ? [{ image: r.src, title: `${r.name}, ${r.role}`, ratio: r.ratio }] : []));
const reviewVideos = reviews.flatMap((r) => (r.type === "video" ? [r.video] : []));

function ReviewCard({ r }: { r: Review }) {
  return (
    <figure className={`review card glow ${r.type}`}>
      {r.type === "video" && <Thumb video={r.video} list={reviewVideos} place="reviews" />}
      {r.type === "shot" && <Shot src={r.src} alt={`Отзыв: ${r.name}, ${r.role}`} ratio={r.ratio} list={shots} />}
      {r.quote && <blockquote>«{r.quote}»</blockquote>}
      {r.type === "voice" && <VoicePlayer voice={r.voice} name={r.name} />}
      <figcaption>
        <b>{r.name}</b>
        <span>{r.role}</span>
      </figcaption>
    </figure>
  );
}

export function Reviews() {
  const { ref, go } = useStrip();
  const seen = useSeen("reviews_view");
  return (
    <section id="reviews" className="block reviews" ref={seen}>
      <div className="rail strip-head">
        <h2 className="t1 rv">Что говорят клиенты</h2>
        <p className="muted">Нажмите на скриншот, чтобы прочитать целиком. Ещё 1800+ отзывов на Kwork</p>
      </div>
      <div className="review-strip" ref={ref} tabIndex={0} role="group" aria-label="Отзывы">
        {reviews.map((r, i) => (
          <ReviewCard key={i} r={r} />
        ))}
      </div>
      <Arrows go={go} what="Отзывы" />
      {settings.telegramReviewsUrl && (
        <p className="rail more-reviews">
          <Out href={settings.telegramReviewsUrl} goal="reviews_telegram">
            Больше отзывов в Telegram
          </Out>
        </p>
      )}
    </section>
  );
}

/* ---------- Процесс и вопросы ---------- */

export function Process() {
  return (
    <section className="block process">
      <div className="rail">
        <h2 className="t1 rv">{process.title}</h2>
        <p className="lead">{process.lead}</p>
        <ol>
          {process.steps.map((s) => (
            <li key={s.title} className="card glow">
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </li>
          ))}
          <li className="step-cta">
            <p>Первый шаг за вами</p>
            <TgButton goal="tg_process" draft={drafts.project}>
              Обсудить проект
            </TgButton>
          </li>
        </ol>
      </div>
    </section>
  );
}

export function Faq({ items, title = "Вопросы и ответы" }: { items: QA[]; title?: string }) {
  return (
    <section id="faq" className="block faq">
      <div className="rail">
        <h2 className="t1 rv">{title}</h2>
        <div className="card faq-card">
          {items.map((f) => (
            <details key={f.q} data-group="faq">
              <summary>
                <h3>{f.q}</h3>
                <Icon name="chevron" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
