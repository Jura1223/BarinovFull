import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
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
            const body = (
              <>
                <span className="grade" style={{ "--pos": c.pos } as CSSProperties}>
                  <Img src={c.photo} alt={`${c.name}, ${c.role}`} />
                  <Img src={c.photo} alt="" className="colour" />
                </span>
                <span className="cast-text">
                  <b>{c.name}</b>
                  <span>{c.role}</span>
                  <em>{c.did}</em>
                </span>
              </>
            );
            return (
              <li key={c.name} className={c.big ? "big" : ""}>
                {c.href ? <a href={c.href}>{body}</a> : <div>{body}</div>}
              </li>
            );
          })}
        </ul>
        <Brands />
      </div>
    </section>
  );
}

export function Brands({ full = false }: { full?: boolean }) {
  return (
    <div className="brands rv">
      <h3 className="label">{brands.title}</h3>
      <p className="brand-names">
        {brands.names.map((n) => (
          <span key={n}>{n} </span>
        ))}
      </p>
      <p className="muted">{brands.note}</p>
      {full ? <Also /> : (
        <details className="more-names">
          <summary>{alsoWorked.title} учёными, музыкантами и блогерами</summary>
          <Also />
        </details>
      )}
    </div>
  );
}

function Also() {
  return (
    <div className="also">
      {alsoWorked.groups.map((g) => (
        <div key={g.title}>
          <h4 className="label">{g.title}</h4>
          <p>{g.names.join(", ")}</p>
        </div>
      ))}
      <p className="outs">
        {alsoWorked.links.map((l) => (
          <Out key={l.href} href={l.href}>
            {l.label}
          </Out>
        ))}
      </p>
    </div>
  );
}

/* ---------- Главные кейсы ---------- */

function Row({ title, items, more }: { title: string; items?: string[]; more?: string[] }) {
  if (!items?.length) return null;
  return (
    <div className="row">
      <dt>{title}</dt>
      <dd>
        {items.length === 1 ? <p>{items[0]}</p> : <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul>}
        {more && (
          <details className="inline-more">
            <summary>Подробнее</summary>
            <ul>{more.map((i) => <li key={i}>{i}</li>)}</ul>
          </details>
        )}
      </dd>
    </div>
  );
}

function CaseHead({ c }: { c: MainCase }) {
  return (
    <header className="case-head">
      <p className="label">{c.kind}</p>
      <h3 className="t2">{c.name}</h3>
      <p className="muted">{c.role}</p>
    </header>
  );
}

function CaseCta({ c, children }: { c: MainCase; children?: ReactNode }) {
  return (
    <div className="case-cta">
      <TgButton goal="tg_case" detail={c.id} draft={drafts.similar(c.name)} kind="line">
        Обсудить похожую задачу
      </TgButton>
      {children}
    </div>
  );
}

const proofs: Slide[] = [
  { image: "/images/cases/vorontsov-before.webp", title: "Профиль Игоря Воронцова до работы: 15,1 тысячи подписчиков", ratio: "818/390" },
  { image: "/images/cases/vorontsov-after.webp", title: "Профиль Игоря Воронцова после: 733 тысячи подписчиков", ratio: "812/594" },
];

export function Cases() {
  const v = vorontsov;
  const g = gogunsky;
  const b = butuzov;
  const vv = [v.review!, ...(v.caseVideo ? [v.caseVideo] : [])];
  const bv = [b.review!, ...(b.caseVideo ? [b.caseVideo] : [])];
  return (
    <section id="cases" className="block cases">
      <div className="rail">
        <h2 className="sr">Кейсы</h2>

        <article id={v.id} className="case case-v">
          <div className="case-v-top">
            <CaseHead c={v} />
            <p className="growth rv" aria-label="С 15 000 до 730 000+ подписчиков за год">
              <span>15 000</span>
              <b>730 000+</b>
              <small>подписчиков за год, только на Reels и без рекламы</small>
              <i className="scale" aria-hidden>
                <i />
              </i>
            </p>
          </div>
          <div className="case-v-body">
            <div className="case-media">
              {vv.map((x) => (
                <figure key={x.title}>
                  <Thumb video={x} list={vv} place="case_vorontsov" className="tall" />
                  <figcaption>{x === v.review ? "Отзыв Игоря" : "Видеокейс"}</figcaption>
                </figure>
              ))}
            </div>
            <div>
              <dl className="rows">
                <Row title="Задача" items={v.task ? [v.task] : undefined} />
                <Row title="Было" items={v.before} />
                <Row title="Что сделал" items={v.done} />
                <Row title="Результат" items={v.result} more={v.resultMore} />
              </dl>
              <div className="proof">
                {proofs.map((p) => "image" in p && <Shot key={p.image} src={p.image} alt={p.title} ratio={p.ratio} list={proofs} />)}
              </div>
              <CaseCta c={v} />
            </div>
          </div>
          <div className="strip">
            {v.videos!.map((x) => (
              <Thumb key={x.title} video={x} list={v.videos} place="case_vorontsov" />
            ))}
          </div>
        </article>

        <article id={g.id} className="case case-g">
          <div className="case-g-photo rv">
            <Img src="/images/people/gogunsky-case.webp" alt="Виталий Гогунский, артист" />
          </div>
          <div>
            <CaseHead c={g} />
            <ul className="metrics">
              {g.metrics.map((m) => (
                <li key={m.label}>
                  <b>{m.value}</b>
                  <span>{m.label}</span>
                </li>
              ))}
            </ul>
            <dl className="rows">
              <Row title="Задача" items={[g.task!]} />
              <Row title="Было" items={g.before} />
              <Row title="Что сделал" items={g.done} more={g.doneMore} />
              <Row title="Результат" items={g.result} />
            </dl>
            <CaseCta c={g}>
              <span className="outs">
                {g.links.map((l) => (
                  <Out key={l.href} href={l.href}>
                    {l.label}
                  </Out>
                ))}
              </span>
            </CaseCta>
          </div>
        </article>

        <article id={b.id} className="case case-b">
          <div>
            <CaseHead c={b} />
            <p className="price rv">
              <small>Консультация Павла стоила</small>
              <span>{b.from}</span>
              <small>а стала стоить</small>
              <b>{b.to}</b>
            </p>
            <dl className="rows">
              <Row title="Задача" items={b.task ? [b.task] : undefined} />
              <Row title="Было" items={b.before} />
              <Row title="Что сделал" items={b.done} />
              <Row title="Результат" items={b.result} />
            </dl>
            <CaseCta c={b} />
          </div>
          <div className="case-b-media">
            {bv.map((x) => (
              <figure key={x.title}>
                <Thumb video={x} list={bv} place="case_butuzov" className="tall" />
                <figcaption>{x === b.review ? "Отзыв Павла" : "Видеокейс"}</figcaption>
              </figure>
            ))}
            <div>
              {b.videos!.map((x) => (
                <Thumb key={x.title} video={x} list={b.videos} place="case_butuzov" />
              ))}
            </div>
            <Shot src="/images/cases/butuzov-profile.webp" alt="Instagram Павла Бутузова: 148 тысяч подписчиков" ratio="1200/530" />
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
            <h3 className="t2">{main.title}</h3>
            <p className="lead">{main.short}</p>
            <div className="case-cta">
              <TgButton goal="tg_service" detail={main.goal} draft={main.draft} className="dark">
                {main.cta}
              </TgButton>
              <a className="go" href={href(main.page!)}>
                Как это устроено
              </a>
            </div>
          </div>
          <ul className="ticks">
            {main.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </div>
        {rest.map((s) => (
          <details key={s.id} id={s.id} className="service" name="service">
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
                <TgButton goal="tg_service" detail={s.goal} draft={s.draft} className="dark">
                  {s.cta}
                </TgButton>
                {s.page && (
                  <a className="go" href={href(s.page)}>
                    Подробнее об услуге
                  </a>
                )}
              </div>
            </div>
          </details>
        ))}
        <p className="extra">{extraServices}</p>
      </div>
    </section>
  );
}

/* ---------- Дополнительные результаты ---------- */

function ProjectRow({ p, full = false }: { p: Project; full?: boolean }) {
  return (
    <article id={p.id} className="project">
      <div className="project-num">
        <b>{p.metric}</b>
        <span>{p.caption}</span>
      </div>
      <div className="project-text">
        <h3 className="t3">{p.name}</h3>
        <p className="muted">
          {p.role}. <em>{p.kind}</em>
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
      <div className={`project-media ${p.videos ? "many" : ""}`}>
        {p.videos ? p.videos.map((v) => <Thumb key={v.title} video={v} list={p.videos} place={`project_${p.id}`} />) : p.shot && <Shot src={p.shot.src} alt={p.shot.alt} ratio={p.shot.ratio} />}
      </div>
    </article>
  );
}

export function Projects({ all = false }: { all?: boolean }) {
  const first = all ? projects : projects.slice(0, 4);
  const rest = all ? [] : projects.slice(4);
  return (
    <section id="projects" className="block projects">
      <div className="rail">
        <h2 className="t1 rv">{all ? "Проекты" : "Ещё результаты"}</h2>
        {first.map((p) => (
          <ProjectRow key={p.id} p={p} full={all} />
        ))}
        {rest.length > 0 && (
          <details className="all-projects" onToggle={(e) => e.currentTarget.open && track("projects_expand", undefined, "p")}>
            <summary className="btn line">
              <span className="when-closed">Показать все проекты</span>
              <span className="when-open">Свернуть</span>
            </summary>
            <div>
              {rest.map((p) => (
                <ProjectRow key={p.id} p={p} />
              ))}
              <a className="go" href={href("/about/")}>
                Обо мне и всех проектах подробно
              </a>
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
    if (startAt && innerWidth >= 1000) el.scrollLeft = mid(kids()[startAt]) - el.clientWidth / 2;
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
  const { ref, active, go } = useStrip(3);
  const seen = useSeen("works_view");
  return (
    <section id="works" className="block works" ref={seen}>
      <div className="rail strip-head">
        <h2 className="t1 rv">Примеры работ</h2>
        <Arrows go={go} what="Работы" />
      </div>
      <div className="timeline">
        <div className="film" ref={ref} tabIndex={0} role="group" aria-label="Лента видеоработ">
          {works.map((v, i) => (
            <Thumb key={v.title} video={v} list={works} place="works" className={`${i === active ? "active" : ""} ${v.ratio === "16/9" ? "wide" : ""}`} />
          ))}
        </div>
        <i className="needle" aria-hidden />
      </div>
    </section>
  );
}

/* ---------- Отзывы ---------- */

const shots: Slide[] = reviews.flatMap((r) => (r.type === "shot" ? [{ image: r.src, title: `${r.name}, ${r.role}`, ratio: r.ratio }] : []));
const reviewVideos = reviews.flatMap((r) => (r.type === "video" ? [r.video] : []));

function ReviewCard({ r }: { r: Review }) {
  return (
    <figure className={`review ${r.type}`}>
      {r.type === "video" && <Thumb video={r.video} list={reviewVideos} place="reviews" />}
      {r.type === "shot" && <Shot src={r.src} alt={`Отзыв: ${r.name}, ${r.role}`} ratio={r.ratio} list={shots} />}
      <figcaption>
        {r.quote && <blockquote>«{r.quote}»</blockquote>}
        {r.type === "voice" && <VoicePlayer voice={r.voice} name={r.name} />}
        <p>
          <b>{r.name}</b>
          <span>{r.role}</span>
        </p>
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
        <Arrows go={go} what="Отзывы" />
      </div>
      <div className="review-strip" ref={ref} tabIndex={0} role="group" aria-label="Лента отзывов">
        {reviews.map((r, i) => (
          <ReviewCard key={i} r={r} />
        ))}
      </div>
      <div className="rail reviews-note">
        <p className="muted">Видео, голосовые и скриншоты переписок. Нажмите на скриншот, чтобы прочитать целиком. Ещё 1800+ отзывов оставили заказчики на Kwork.</p>
        {settings.telegramReviewsUrl && (
          <Out href={settings.telegramReviewsUrl} goal="reviews_telegram">
            Больше отзывов в Telegram
          </Out>
        )}
      </div>
    </section>
  );
}

/* ---------- Процесс и вопросы ---------- */

export function Process() {
  return (
    <section className="block process">
      <div className="rail process-grid">
        <div>
          <h2 className="t1 rv">{process.title}</h2>
          <p className="lead">{process.lead}</p>
        </div>
        <ol>
          {process.steps.map((s) => (
            <li key={s.title}>
              <h3 className="t3">{s.title}</h3>
              <p>{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Faq({ items, title = "Вопросы и ответы" }: { items: QA[]; title?: string }) {
  return (
    <section id="faq" className="block faq">
      <div className="rail faq-grid">
        <h2 className="t1 rv">{title}</h2>
        <div>
          {items.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>
                <h3>{f.q}</h3>
                <i className="plus" aria-hidden />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
