import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
  alsoWorked,
  backstage,
  brands,
  butuzov,
  chernyak,
  clients,
  extraServices,
  gogunsky,
  kworkReviews,
  process,
  projects,
  reviews,
  services,
  vorontsov,
  works,
  type MainCase,
  type Person,
  type Project,
  type QA,
  type Review,
  type Video,
} from "@/content/site";
import { settings } from "@/content/settings";
import { track } from "@/lib/analytics";
import { href } from "@/lib/paths";
import type { Slide } from "./Viewer";
import { Icon, Img, Out, Shot, Thumb, VoicePlayer } from "./ui";

/* ---------- С кем я работал ---------- */

/** Фото, имя и настоящий скриншот профиля. Скриншот лежит в карточке целиком, ничего не перекрывает. */
function PersonCard({ p }: { p: Person }) {
  const out = p.href?.startsWith("http");
  const body = (
    <>
      <span className="person-photo">
        <Img
          src={p.photo!}
          alt={`${p.name}, ${p.role}`}
          style={{ objectPosition: p.pos } as CSSProperties}
        />
      </span>
      <span className="person-text">
        <b className="name">{p.name}</b>
        <span>{p.role}</span>
        {p.subs && <strong className="subs">{p.subs}</strong>}
        {p.did && <em>{p.did}</em>}
      </span>
      {p.profile && <Img src={p.profile.src} alt={p.profile.alt} className="profile" />}
    </>
  );
  return p.href ? (
    <a
      className="person"
      href={p.href}
      data-cursor={out ? "Открыть профиль" : "К проекту"}
      {...(out ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {body}
    </a>
  ) : (
    <div className="person">{body}</div>
  );
}

export function Clients() {
  return (
    <section id="clients" className="block clients">
      <div className="rail">
        <h2 className="t1 rv">С кем я работал</h2>
        <ul className="cast">
          {clients.map((c) => (
            <li key={c.name} className="rv">
              <PersonCard p={c} />
            </li>
          ))}
        </ul>
        <Brands />
      </div>
      <People />
    </section>
  );
}

/** Лента людей во всю ширину. На телефоне карточка всегда встаёт по центру, по бокам видны соседи. */
export function People() {
  const { ref, go } = useStrip(1);
  return (
    <div className="people">
      <h3 className="t2 rv">{alsoWorked.title}</h3>
      <SwipeHint />
      <div className="strip-wrap">
        <div
          className="people-strip"
          ref={ref}
          tabIndex={0}
          role="group"
          aria-label="Люди, с которыми работал"
        >
          {alsoWorked.people.map((p) => (
            <PersonCard key={p.name} p={p} />
          ))}
        </div>
        <Arrows go={go} what="Люди" />
        <StripBar />
      </div>
    </div>
  );
}

/** Подсказка для телефона: карточки листаются вбок */
function SwipeHint() {
  return (
    <p className="swipe" aria-hidden>
      <Icon name="left" />
      Листайте вбок
      <Icon name="right" />
    </p>
  );
}

/** Полоска под лентой: видно, сколько ещё впереди. Положение задаёт useStrip. */
function StripBar() {
  return (
    <span className="strip-bar" aria-hidden>
      <i />
    </span>
  );
}

export function Brands() {
  return (
    <div className="brands">
      <h3 className="t2 rv">{brands.title}</h3>
      <ul className="logos rv">
        {brands.items.map((b) => (
          <li key={b.name}>
            {b.logo && (
              <img
                src={b.logo}
                alt={b.full ? b.name : ""}
                loading="lazy"
                decoding="async"
                className={b.full ? "full" : ""}
              />
            )}
            {!b.full && <span className={b.wordmark ? "wordmark" : ""}>{b.name}</span>}
          </li>
        ))}
      </ul>
      <p className="muted brands-note">{brands.note}</p>
    </div>
  );
}

/* ---------- Главные кейсы ---------- */

/** Лицо, имя и короткий рассказ. На телефоне фото справа от имени. */
function CaseHead({ c }: { c: MainCase }) {
  return (
    <header className={`case-head ${c.photo ? "" : "no-photo"}`}>
      <div className="case-name">
        <h3 className="name">{c.name}</h3>
        <p className="muted">{c.role}</p>
      </div>
      {c.photo && (
        <div className="case-face">
          <Img src={c.photo} alt={`${c.name}, ${c.role}`} />
        </div>
      )}
      {c.story && (
        <div className="story">
          {c.story.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>
      )}
    </header>
  );
}

function Tiles({ c }: { c: MainCase }) {
  return (
    <ul className="tiles rv">
      {c.tiles!.map((t) => (
        <li key={t.label} className="card">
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
        <ul>
          {c.before!.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      </div>
      <span className="ba-arrow" aria-hidden>
        <Icon name="right" />
      </span>
      <div className="card now">
        <h4>Стало</h4>
        <ul>
          {c.result!.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Done({ c }: { c: MainCase }) {
  return (
    <div className="card done rv">
      <h4>Что я сделал</h4>
      <ul className="ticks">
        {c.done!.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </div>
  );
}

const proofs: Slide[] = [
  {
    image: "/images/cases/vorontsov-before.webp",
    title: "Профиль Игоря Воронцова до работы: 15,1 тысячи подписчиков",
    ratio: "818/390",
  },
  {
    image: "/images/cases/vorontsov-now.webp",
    title:
      "Профиль Игоря Воронцова сейчас: 742 тысячи подписчиков, подписаны horsewhitehorse и vladtopalovofficial",
    ratio: "1056/976",
  },
];

/** Рост подписчиков: обычный столбчатый график со шкалой. Известны две точки, поэтому и столбцов два. */
function Growth() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current!;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        el.classList.add("in");
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const max = 800;
  return (
    <div className="card growth" ref={box}>
      <p className="growth-say">Подписчики в Instagram* за год</p>
      <div
        className="chart"
        role="img"
        aria-label="График: было 15 тысяч подписчиков, через год стало больше 730 тысяч"
      >
        <div className="plot" aria-hidden>
          {[0, 200, 400, 600, 800].map((v) => (
            <span key={v} className="grid" style={{ bottom: `${(v / max) * 100}%` }}>
              {v ? `${v} тыс.` : "0"}
            </span>
          ))}
          <div className="col" style={{ height: `${(15 / max) * 100}%` }}>
            <b className="num">15 тыс.</b>
            <i />
          </div>
          <div className="col to" style={{ height: `${(730 / max) * 100}%` }}>
            <b className="num">730+ тыс.</b>
            <i />
          </div>
        </div>
        <div className="axis" aria-hidden>
          <span>Было</span>
          <span>Через год</span>
        </div>
      </div>
      <p className="muted growth-note">Рост в 48 раз, без рекламы и таргета.</p>
      <div className="proof">
        {proofs.map(
          (p, i) =>
            "image" in p && (
              <figure key={p.image}>
                <Shot
                  src={p.image}
                  thumb={
                    i
                      ? "/images/profiles/vorontsov-new.webp"
                      : "/images/profiles/vorontsov-old.webp"
                  }
                  alt={p.title}
                  ratio={p.ratio}
                  list={proofs}
                />
                <figcaption>{i ? "Сейчас" : "Было"}</figcaption>
              </figure>
            ),
        )}
      </div>
    </div>
  );
}

/** Ряд роликов. На узком экране листается пальцем или мышью, полоска показывает, сколько впереди. */
function Slider({ children }: { children: ReactNode }) {
  const { ref } = useStrip();
  return (
    <div className="strip-wrap">
      <div
        className="strip"
        ref={ref}
        tabIndex={0}
        role="group"
        aria-label="Ролики, можно листать вбок"
      >
        {children}
      </div>
      <StripBar />
    </div>
  );
}

/** Просмотры уже видны на обложках, поэтому подписей снизу нет. */
function Strip({ videos, place }: { videos: Video[]; place: string }) {
  return (
    <Slider>
      {videos.map((x) => (
        <Thumb key={x.title} video={x} list={videos} place={place} />
      ))}
    </Slider>
  );
}

const vitaly: Slide[] = gogunsky.shots.map((x) => ({
  image: x.src,
  title: x.alt,
  ratio: "348/532",
}));

export function Cases() {
  const v = vorontsov;
  const g = gogunsky;
  const b = butuzov;
  const d = chernyak;
  const vv = [v.review!, ...(v.caseVideo ? [v.caseVideo] : [])];
  const bv = [b.review!, ...(b.caseVideo ? [b.caseVideo] : [])];
  return (
    <section id="cases" className="block cases">
      <div className="rail">
        <h2 className="t1 rv">Кейсы</h2>

        <article id={v.id} className="case">
          <CaseHead c={v} />
          <div className="case-top">
            <Growth />
            <div className="case-media">
              {vv.map((x) => (
                <figure key={x.title}>
                  <Thumb video={x} list={vv} place="case_vorontsov" className="tall" />
                  <figcaption>
                    <b>{x === v.review ? "Видеоотзыв Игоря" : "Видеокейс"}</b>
                    {x === v.review && (
                      <span>
                        «Если хотите реально офигенного рилсмейкера себе, Юра это тот, кто вам
                        нужен»
                      </span>
                    )}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
          <Tiles c={v} />
          <BeforeAfter c={v} />
          <Done c={v} />
          <h4 className="sub">Ролики для Игоря</h4>
          <Strip videos={v.videos!} place="case_vorontsov" />
        </article>

        <article id={g.id} className="case">
          <CaseHead c={g} />
          <Tiles c={g} />
          <h4 className="sub">Ролики для Виталия</h4>
          <Slider>
            {g.shots.map((x) => (
              <Shot key={x.src} src={x.src} alt={x.alt} ratio="348/532" list={vitaly} />
            ))}
          </Slider>
          <BeforeAfter c={g} />
          <Done c={g} />
        </article>

        <article id={b.id} className="case">
          <CaseHead c={b} />
          <div
            className="price rv"
            role="group"
            aria-label={`Стоимость консультации выросла с ${b.from} до ${b.to}`}
          >
            <div className="card">
              <small>Точка А: консультация стоила</small>
              <b className="num">{b.from}</b>
            </div>
            <span className="ba-arrow" aria-hidden>
              <Icon name="right" />
            </span>
            <div className="card now">
              <small>Точка Б: консультация стоит</small>
              <b className="num">{b.to}</b>
            </div>
          </div>
          <BeforeAfter c={b} />
          <Done c={b} />
          <div className="case-b-media">
            <figure className="proof-shot">
              <Shot
                src="/images/cases/pavel-butuzov-instagram.webp"
                alt="Instagram Павла Бутузова: 148 тысяч подписчиков, подписан arsenmarkaryan"
                ratio="1200/984"
              />
              <figcaption>После нашей работы на аккаунт подписался Арсен Маркарян</figcaption>
            </figure>
            {bv.map((x) => (
              <figure key={x.title}>
                <Thumb video={x} list={bv} place="case_butuzov" className="tall" />
                <figcaption>
                  <b>{x === b.review ? "Видеоотзыв Павла" : "Видеокейс"}</b>
                  {x === b.review && (
                    <span>Слушал подкаст с Павлом, а там меня упоминают и нахваливают</span>
                  )}
                </figcaption>
              </figure>
            ))}
            {b.videos!.map((x) => (
              <figure key={x.title}>
                <Thumb video={x} list={b.videos} place="case_butuzov" className="tall" />
              </figure>
            ))}
          </div>
        </article>

        <article id={d.id} className="case">
          <CaseHead c={d} />
          <Strip videos={d.videos!} place="case_chernyak" />
          <div className="case-pair">
            <Tiles c={d} />
            <Img src={d.profile.src} alt={d.profile.alt} className="profile" />
          </div>
          <div className="case-pair">
            <Done c={d} />
            <div className="card said">
              <blockquote>«{d.quote}»</blockquote>
              <VoicePlayer voice={d.voice} name={d.name} />
            </div>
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
            <a className="btn line" href={href(main.page!)}>
              Подробнее об услуге
            </a>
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
                {s.page && (
                  <a className="btn line" href={href(s.page)}>
                    Подробнее об услуге
                  </a>
                )}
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
    <article
      id={p.id}
      className={`project card ${p.videos ? "wide" : ""} ${p.shot?.ratio === "640/360" ? "flat" : ""}`}
    >
      <div className="project-media">
        {p.videos
          ? p.videos.map((v) => (
              <Thumb key={v.title} video={v} list={p.videos} place={`project_${p.id}`} />
            ))
          : p.shot && <Shot src={p.shot.src} alt={p.shot.alt} ratio={p.shot.ratio} />}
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
        {[p.stat, p.stat2].map(
          (x) => x && <Img key={x.src} src={x.src} alt={x.alt} className="profile" />,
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
          <details
            className="all-projects"
            onToggle={(e) => e.currentTarget.open && track("projects_expand", undefined, "p")}
          >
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
      el.parentElement!.style.setProperty(
        "--p",
        String(el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth)),
      );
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
      addEventListener("pointerup", up);
      addEventListener("pointercancel", up);
      addEventListener("blur", up);
    };
    const move = (e: PointerEvent) => {
      moved = Math.abs(e.clientX - from);
      if (moved > 5) el.classList.add("drag");
      el.scrollLeft = left - (e.clientX - from);
    };
    const up = () => {
      removeEventListener("pointermove", move);
      removeEventListener("pointerup", up);
      removeEventListener("pointercancel", up);
      removeEventListener("blur", up);
      el.classList.remove("drag");
    };
    const noDrag = (e: DragEvent) => e.preventDefault();
    const click = (e: MouseEvent) => {
      if (moved > 5) {
        e.preventDefault();
        e.stopPropagation();
      }
      moved = 0;
    };
    el.addEventListener("pointerdown", down);
    el.addEventListener("click", click, true);
    el.addEventListener("dragstart", noDrag);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("scroll", on);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("click", click, true);
      el.removeEventListener("dragstart", noDrag);
      up();
    };
  }, [startAt]);

  const go = (d: number) => {
    const el = ref.current!;
    const all = el.children;
    const k = all[Math.min(all.length - 1, Math.max(0, active + d))] as HTMLElement;
    el.scrollTo({
      left: k.offsetLeft + k.offsetWidth / 2 - el.clientWidth / 2,
      behavior: "smooth",
    });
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
  const { ref, active, go } = useStrip(1);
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
            <Thumb
              key={v.title}
              video={v}
              list={works}
              place="works"
              hint={i === 1 ? "Нажмите, чтобы посмотреть" : undefined}
              className={`${i === active ? "active" : ""} ${v.ratio === "16/9" ? "wide" : ""}`}
            />
          ))}
        </div>
        <i className="needle" aria-hidden />
        <Arrows go={go} what="Работы" />
      </div>
    </section>
  );
}

/* ---------- Отзывы ---------- */

const shots: Slide[] = reviews.flatMap((r) =>
  r.type === "shot" ? [{ image: r.src, title: `${r.name}, ${r.role}`, ratio: r.ratio }] : [],
);
const reviewVideos = reviews.flatMap((r) => (r.type === "video" ? [r.video] : []));

function ReviewCard({ r }: { r: Review }) {
  return (
    <figure className={`review card ${r.type}`}>
      {r.type === "video" && <Thumb video={r.video} list={reviewVideos} place="reviews" />}
      {r.type === "shot" && (
        <Shot src={r.src} alt={`Отзыв: ${r.name}, ${r.role}`} ratio={r.ratio} list={shots} />
      )}
      {r.quote && <blockquote>«{r.quote}»</blockquote>}
      {r.type === "video" && r.note && <p>{r.note}</p>}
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
        <p className="muted">Нажмите на скриншот, чтобы прочитать целиком</p>
      </div>
      <SwipeHint />
      <div className="strip-wrap">
        <div className="review-strip" ref={ref} tabIndex={0} role="group" aria-label="Отзывы">
          {reviews.map((r, i) => (
            <ReviewCard key={i} r={r} />
          ))}
        </div>
        <Arrows go={go} what="Отзывы" />
        <StripBar />
      </div>
      <div className="rail kwork">
        <h3 className="t2 rv">И ещё 1800+ отзывов на Kwork</h3>
        <ul>
          {kworkReviews.map((r) => (
            <li key={r.src}>
              <Img src={r.src} alt={r.alt} />
            </li>
          ))}
        </ul>
      </div>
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
            <li key={s.title} className="card">
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </li>
          ))}
        </ol>
        <h3 className="t2 rv backstage-title">{backstage.title}</h3>
        <ul className="backstage">
          {backstage.items.map((x) => (
            <li key={x.src} style={{ "--ar": x.ratio } as CSSProperties}>
              <Shot src={x.src} alt={x.alt} ratio={x.ratio} />
              <p className="muted">{x.caption}</p>
            </li>
          ))}
        </ul>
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
