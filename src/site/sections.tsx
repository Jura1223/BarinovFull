import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";
import {
  alsoWorked,
  backstage,
  brands,
  butuzov,
  chernyak,
  clients,
  drafts,
  gogunsky,
  kworkReviews,
  process,
  projects,
  reviews,
  services,
  teamwork,
  vorontsov,
  works,
  worksNote,
  worksStart,
  type MainCase,
  type Person,
  type Project,
  type QA,
  type Review,
  type Video,
} from "@/content/site";
import { settings } from "@/content/settings";
import { track } from "@/lib/analytics";
import { fxOn } from "@/lib/fx";
import { href, tg } from "@/lib/paths";
import type { Slide } from "./Viewer";
import { dims, Icon, Img, Out, Shot, Thumb, VoicePlayer } from "./ui";

/* ---------- С кем я работал ---------- */

/** Фото, имя, кто это и что делал. Ссылки только на кейсы внутри сайта. shot: показать настоящий скриншот профиля. */
function PersonCard({ p, shot = false }: { p: Person; shot?: boolean }) {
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
      {shot && p.profile && <Img src={p.profile.src} alt={p.profile.alt} className="profile" />}
    </>
  );
  return p.href ? (
    <a className="person" href={href("/" + p.href)} data-cursor="К проекту">
      {body}
    </a>
  ) : (
    <div className="person">{body}</div>
  );
}

/** Все, с кем работал, видны сразу: пять крупно, остальные сеткой помельче. */
export function Clients() {
  return (
    <section id="clients" className="block clients">
      <div className="rail">
        <h2 className="t1">С кем я работал</h2>
        <ul className="stars">
          {clients.map((c) => (
            <li key={c.name}>
              <PersonCard p={c} />
            </li>
          ))}
        </ul>
        <ul className="folk">
          {alsoWorked.people.map((p) => (
            <li key={p.name}>
              <PersonCard p={p} />
            </li>
          ))}
        </ul>
        <Brands />
      </div>
    </section>
  );
}

/** Лента людей во всю ширину. На телефоне карточка всегда встаёт по центру, по бокам видны соседи. */
export function People() {
  const { ref, go } = useStrip(1);
  return (
    <div className="people">
      <h3 className="t2">{alsoWorked.title}</h3>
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
            <PersonCard key={p.name} p={p} shot />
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
      <h3 className="t2">{brands.title}</h3>
      <ul className="logos">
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

/* ---------- Главный кейс и остальные ---------- */

/** Кто это, результат заголовком и короткий рассказ. На телефоне фото справа от имени. */
function CaseHead({ c }: { c: MainCase }) {
  return (
    <header className={`case-head ${c.photo ? "" : "no-photo"}`}>
      <div className="case-name">
        <p className="case-who">
          <b className="name">{c.name}</b>
          <span className="muted">{c.role}</span>
        </p>
        <h3 className="t2">
          <Accent text={c.title!} part={c.accent!} />
        </h3>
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

/** Главная часть заголовка оранжевым, цифры не отрываются от слов при переносе */
function Accent({ text, part }: { text: string; part: string }) {
  const [a, b] = text.split(part);
  return (
    <>
      {a}
      <span>{part.replaceAll(" ", "\u00a0")}</span>
      {b}
    </>
  );
}

function Tiles({ c, className = "" }: { c: MainCase; className?: string }) {
  return (
    <ul className={`tiles ${className}`}>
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
    <div className="ba">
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
    <div className="card done">
      <h4>Что я сделал</h4>
      <ul className="ticks">
        {c.done!.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </div>
  );
}

/** Подробности кейса: лежат в HTML целиком, на странице раскрываются кнопкой. */
function CaseMore({
  c,
  label = "Что было, что сделал и что получилось",
  children,
}: {
  c: MainCase;
  label?: string;
  children?: ReactNode;
}) {
  return (
    <details
      className="case-more"
      onToggle={(e) => e.currentTarget.open && track("case_open", { case: c.id }, c.id)}
    >
      <summary className="btn ghost">
        <span className="when-closed">{label}</span>
        <span className="when-open">Свернуть</span>
        <Icon name="chevron" />
      </summary>
      <div className="case-more-body">
        {c.more && (
          <div className="story">
            {c.more.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        )}
        {c.before && c.result && <BeforeAfter c={c} />}
        <Done c={c} />
        {children}
      </div>
    </details>
  );
}

/** Оба скриншота на русском и в одном масштабе. По нажатию открываются целиком. */
const proofs: Slide[] = [
  {
    image: "/images/cases/vorontsov-before.webp",
    title: "Профиль Игоря Воронцова до работы: 15,1 тысячи подписчиков",
    ratio: "818/390",
  },
  {
    image: "/images/profiles/vorontsov-ru-new.webp",
    title: "Профиль Игоря Воронцова сейчас: 742 тысячи подписчиков",
    ratio: "566/215",
  },
];
const proofThumbs = [
  "/images/profiles/vorontsov-ru-old.webp",
  "/images/profiles/vorontsov-ru-new.webp",
];

/** Рост подписчиков: обычный столбчатый график со шкалой. Известны две точки, поэтому и столбцов два. */
export function Growth() {
  const col = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLElement>(null);
  // График показался: столбец сам дорастает до конца. От прокрутки не зависит,
  // иначе промежуточное число выглядит как настоящий результат
  useEffect(() => {
    if (!fxOn()) return;
    const el = col.current!;
    const label = num.current!;
    const plot = el.parentElement!;
    // Уже на экране или выше: показываем готовым, без обнуления на глазах
    if (plot.getBoundingClientRect().top < innerHeight) return;
    const full = label.textContent!;
    let raf = 0;
    const paint = (k: number) => {
      el.style.setProperty("--g", String(k));
      const n = Math.round(15 + 715 * k);
      label.textContent = n >= 730 ? full : `${n} тыс.`;
    };
    paint(0);
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const step = (t: number) => {
          const k = Math.min(1, Math.max(0, (t - t0) / 1300));
          paint(1 - (1 - k) ** 3);
          if (k < 1) raf = requestAnimationFrame(step);
          else el.classList.add("grown");
        };
        raf = requestAnimationFrame(step);
      },
      // Сверху запас: быстро пролистали мимо, график всё равно дорастёт
      { rootMargin: "99999px 0px -22% 0px" },
    );
    io.observe(plot);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      label.textContent = full;
      el.style.removeProperty("--g");
    };
  }, []);
  const max = 800;
  return (
    <div className="card growth">
      <p className="growth-say">Подписчики в Instagram* за первый год</p>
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
          <div className="col to" ref={col} style={{ height: `${(730 / max) * 100}%` }}>
            <b className="num" ref={num}>
              730+ тыс.
            </b>
            <i />
          </div>
        </div>
        <div className="axis" aria-hidden>
          <span>На старте</span>
          <span>Через год</span>
        </div>
      </div>
      <div className="proof">
        {proofs.map(
          (p, i) =>
            "image" in p && (
              <figure key={p.image}>
                <Shot
                  src={p.image}
                  thumb={proofThumbs[i]}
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

/** Мысли Юры от первого лица: цитата с его лицом, чтобы было ясно, кто говорит. */
export function MyWords({ text }: { text: string[] }) {
  return (
    <figure className="card my-words">
      <figcaption>
        <Img src="/images/site/portrait-circle.webp" alt="" />
        <span>
          <b className="name">Юра Баринов</b>
          <span className="muted">Контент-продюсер</span>
        </span>
      </figcaption>
      <blockquote>
        {text.map((t) => (
          <p key={t}>
            {t.split(" ").map((w, i) => (
              <span key={i} className="w">
                {i ? ` ${w}` : w}
              </span>
            ))}
          </p>
        ))}
      </blockquote>
    </figure>
  );
}

/** Ряд роликов. На узком экране листается пальцем или мышью, полоска показывает, сколько впереди. */
export function Slider({ children }: { children: ReactNode }) {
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

/** Флагманский кейс: результат заголовком, доказательства сразу, подробности за кнопкой. */
export function Flagship() {
  const v = vorontsov;
  const reviews = [v.review!, ...(v.caseVideo ? [v.caseVideo] : [])];
  const reels = [v.before15, ...v.videos!];
  return (
    <section id="cases" className="block flagship">
      <article id={v.id} className="rail">
        <header className="flag-head">
          <p className="flag-who">
            <Img src={v.photo!} alt={`${v.name}, ${v.role}`} />
            <span>
              <b className="name">{v.name}</b>
              <span className="muted">{v.role}</span>
            </span>
          </p>
          <h2 className="t1">
            <Accent text={v.title!} part="730 тыс." />
          </h2>
        </header>

        <Tiles c={v} className="lead-first" />

        <div className="flag-top">
          <Growth />
          <div className="flag-side">
            {reviews.map((x) => (
              <figure key={x.title}>
                <Thumb video={x} list={reviews} place="case_vorontsov" className="tall" />
                <figcaption>
                  <b>{x === v.review ? "Видеоотзыв Игоря" : "Видеокейс"}</b>
                  {x === v.review && (
                    <span>
                      «Если хотите реально офигенного рилсмейкера себе, Юра это тот, кто вам нужен»
                    </span>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <MyWords text={v.story!} />

        <h3 className="t2 flag-sub">Как изменились ролики</h3>
        <p className="muted flag-note">
          Первый вышел до нашей работы, остальные уже делали вместе с Игорем
        </p>
        <Slider>
          {reels.map((x, i) => (
            <Thumb
              key={x.title}
              video={x}
              list={reels}
              place="case_vorontsov"
              tag={i ? "После" : "До"}
              className={i ? "" : "old"}
            />
          ))}
        </Slider>

        <CaseMore c={v} label="Как развивали блог и продажи">
          <figure className="proof-shot">
            <Shot
              src="/images/cases/vorontsov-now.webp"
              alt="Instagram Игоря Воронцова: 742 тысячи подписчиков, подписаны horsewhitehorse и vladtopalovofficial"
              ratio="1056/976"
            />
            <figcaption>На Игоря подписались Дмитрий Белоконь и Влад Топалов</figcaption>
          </figure>
        </CaseMore>
        <a className="btn line case-link" href={href("/cases/igor-vorontsov/")}>
          Читать кейс Игоря целиком
        </a>
      </article>
    </section>
  );
}

/** Обложки роликов Виталия: где есть файл, ролик играет, остальные открываются картинкой. */
const vitaly: Slide[] = gogunsky.shots.map((x) =>
  x.file
    ? { file: x.file, poster: x.src, title: x.alt }
    : { image: x.src, title: x.alt, ratio: "348/532" },
);

export function MoreCases() {
  const g = gogunsky;
  const b = butuzov;
  const d = chernyak;
  const bv = [b.review!, ...(b.caseVideo ? [b.caseVideo] : [])];
  return (
    <section id="more-cases" className="block cases">
      <div className="rail">
        <h2 className="t1">Другие кейсы</h2>

        <article id={g.id} className="case">
          <CaseHead c={g} />
          <Tiles c={g} className="duo" />
          <Slider>
            {g.shots.map((x, i) =>
              x.file ? (
                <Thumb
                  key={x.src}
                  video={vitaly[i] as Video}
                  slides={vitaly}
                  place="case_gogunsky"
                />
              ) : (
                <Shot key={x.src} src={x.src} alt={x.alt} ratio="348/532" list={vitaly} />
              ),
            )}
          </Slider>
          <CaseMore c={g} />
        </article>

        <article id={b.id} className="case">
          <CaseHead c={b} />
          <div className="money">
            <p>Пока мы работали над блогом, Паша поднял стоимость часа консультации</p>
            <div className="card">
              <small>Было</small>
              <b className="num">{b.from}</b>
            </div>
            <span className="ba-arrow" aria-hidden>
              <Icon name="right" />
            </span>
            <div className="card now">
              <small>Стало</small>
              <b className="num">{b.to}</b>
            </div>
            <b className="num plus75">{b.growth}</b>
          </div>
          <div className="case-b-media">
            <figure className="proof-shot">
              <Shot
                src="/images/cases/pavel-butuzov-profile.webp"
                alt="Instagram Павла Бутузова: 148 тысяч подписчиков, подписан arsenmarkaryan"
                ratio="1200/984"
              />
              <figcaption>После нашей работы на аккаунт подписался Арсен Маркарян</figcaption>
            </figure>
            {bv.map((x) => (
              <figure key={x.title} className="said-video">
                <Thumb video={x} list={bv} place="case_butuzov" className="tall" />
                <figcaption>
                  <b>{x === b.review ? "Павел в подкасте" : "Видеокейс"}</b>
                  {x === b.review && <span>«{b.quote}»</span>}
                </figcaption>
              </figure>
            ))}
            {b.videos!.map((x) => (
              <figure key={x.title} className="said-video">
                <Thumb video={x} list={b.videos} place="case_butuzov" className="tall" />
                <figcaption>
                  <b>«Почему тебе плохо, если всё хорошо?»</b>
                  <span>899 тысяч просмотров</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <CaseMore c={b} />
        </article>

        <article id={d.id} className="case">
          <CaseHead c={d} />
          <div className="case-pair">
            <div className="stack">
              <Img src={d.profile.src} alt={d.profile.alt} className="profile" />
            </div>
            <div className="card said">
              <blockquote>«{d.quote}»</blockquote>
              <VoicePlayer voice={d.voice} name={d.name} />
            </div>
          </div>
          <Strip videos={d.videos!} place="case_chernyak" />
          <CaseMore c={d} label="Что я сделал" />
        </article>
      </div>
    </section>
  );
}

/* ---------- Форматы сотрудничества ---------- */

export function Services() {
  const [main, ...rest] = services;
  const seen = useSeen("services_view");
  return (
    <section id="services" className="block services" ref={seen}>
      <div className="rail">
        <h2 className="t1">Форматы сотрудничества</h2>
        <div className="service-main" id={main.id}>
          <div>
            <p className="when">{main.when}</p>
            <h3 className="t1">{main.title}</h3>
            <p className="lead">{main.short}</p>
            <a className="btn line only-desk" href={href(main.page!)}>
              Подробнее об услуге
            </a>
          </div>
          <ul className="ticks">
            {main.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
          <a className="btn line only-phone" href={href(main.page!)}>
            Подробнее об услуге
          </a>
        </div>
        <div className="service-list">
          {rest.map((s) => (
            <details
              key={s.id}
              id={s.id}
              className="service"
              data-group="service"
              onToggle={(e) =>
                e.currentTarget.open && track("service_open", { service: s.goal }, s.id)
              }
            >
              <summary>
                <span>
                  <h3 className="t3">{s.title}</h3>
                  <span className="when">{s.when}</span>
                </span>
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
        <Ways />
      </div>
    </section>
  );
}

/** Лично, вместе с командой клиента или со своими людьми. */
export function Ways() {
  return (
    <div className="ways">
      <h3 className="t2">{teamwork.title}</h3>
      <ul>
        {teamwork.items.map((w) => (
          <li key={w.t}>
            <h4>{w.t}</h4>
            <p>{w.d}</p>
          </li>
        ))}
      </ul>
    </div>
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
        {p.points.length > 0 && (
          <ul className="ticks">
            {p.points.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        )}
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
        <h2 className="t1">{all ? "Проекты" : "Ещё результаты"}</h2>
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
    let speed = 0;
    let last = { x: 0, t: 0 };
    let glide = 0;
    /**
     * Мышь отпустили: лента плавно докатывается сама. Если она магнитится, то ровно до карточки.
     * Магнит CSS всё это время выключен (.drag), иначе браузер переставляет ленту рывком.
     */
    const settle = () => {
      const max = el.scrollWidth - el.clientWidth;
      let to = Math.min(max, Math.max(0, el.scrollLeft + speed * 260));
      if (getComputedStyle(el).getPropertyValue("--magnet")) {
        const at = kids().map((k) => Math.min(max, Math.max(0, mid(k) - el.clientWidth / 2)));
        to = at.reduce((a, b) => (Math.abs(b - to) < Math.abs(a - to) ? b : a));
      }
      const start = el.scrollLeft;
      const calm = !document.documentElement.classList.contains("fx");
      const t0 = performance.now();
      const step = (t: number) => {
        const k = calm ? 1 : Math.min(1, Math.max(0, (t - t0) / 520));
        el.scrollLeft = start + (to - start) * (1 - (1 - k) ** 3);
        if (k < 1) glide = requestAnimationFrame(step);
        else stop();
      };
      glide = requestAnimationFrame(step);
    };
    const stop = () => {
      cancelAnimationFrame(glide);
      glide = 0;
      el.classList.remove("drag");
    };
    const down = (e: PointerEvent) => {
      if (glide) stop();
      if (e.pointerType !== "mouse" || e.button) return;
      speed = 0;
      last = { x: e.clientX, t: e.timeStamp };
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
      const dt = e.timeStamp - last.t;
      if (dt > 0) speed = 0.7 * ((last.x - e.clientX) / dt) + 0.3 * speed;
      last = { x: e.clientX, t: e.timeStamp };
      el.scrollLeft = left - (e.clientX - from);
    };
    const free = () => {
      removeEventListener("pointermove", move);
      removeEventListener("pointerup", up);
      removeEventListener("pointercancel", up);
      removeEventListener("blur", up);
    };
    const up = (e: Event) => {
      free();
      if (!el.classList.contains("drag")) return;
      // Подержали на месте и отпустили: катиться некуда
      if (e.timeStamp - last.t > 80) speed = 0;
      settle();
    };
    const wheel = () => glide && stop();
    const noDrag = (e: DragEvent) => e.preventDefault();
    const click = (e: MouseEvent) => {
      if (moved > 5) {
        e.preventDefault();
        e.stopPropagation();
      }
      moved = 0;
    };
    el.addEventListener("pointerdown", down);
    el.addEventListener("wheel", wheel, { passive: true });
    el.addEventListener("click", click, true);
    el.addEventListener("dragstart", noDrag);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("scroll", on);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("wheel", wheel);
      el.removeEventListener("click", click, true);
      el.removeEventListener("dragstart", noDrag);
      free();
      stop();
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

/** Лента на экране, экономия трафика не включена: ролик в центре можно оживить */
function useLive(ref: RefObject<HTMLElement | null>) {
  const [live, setLive] = useState(false);
  useEffect(() => {
    const net = (navigator as { connection?: { saveData?: boolean } }).connection;
    if (!fxOn() || net?.saveData) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: 0.5 });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, [ref]);
  return live;
}

export function Works() {
  const { ref, active, go } = useStrip(worksStart);
  const seen = useSeen("works_view");
  const live = useLive(ref);
  const note = worksNote.replace("напишите мне в Telegram.", "");
  return (
    <section id="works" className="block works" ref={seen}>
      <div className="rail strip-head">
        <h2 className="t1">Примеры работ</h2>
      </div>
      <div className="timeline">
        <div className="film" ref={ref} tabIndex={0} role="group" aria-label="Лента видеоработ">
          {works.map((v, i) => (
            <Thumb
              key={v.title}
              video={v}
              list={works}
              place="works"
              live={live && i === active}
              hint={i === worksStart ? "Нажмите, чтобы посмотреть" : undefined}
              className={`${i === active ? "active" : ""} ${v.ratio === "16/9" ? "wide" : ""}`}
            />
          ))}
        </div>
        <i className="needle" aria-hidden />
        <Arrows go={go} what="Работы" />
      </div>
      <p className="rail works-note">
        {note}
        <a
          href={tg(drafts.examples)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("tg_works")}
        >
          напишите мне в Telegram
        </a>
      </p>
    </section>
  );
}

/* ---------- Отзывы ---------- */

const shots: Slide[] = reviews.flatMap((r) =>
  r.type === "shot" ? [{ image: r.src, title: `${r.name}, ${r.role}`, ratio: r.ratio }] : [],
);
const ratioOf = (src: string) => {
  const d = dims(src);
  return `${d.width}/${d.height}`;
};
/** Длинный отзыв: на телефоне карточка подрезана, целиком открывается по нажатию */
const isTall = (src: string) => {
  const d = dims(src);
  return Number(d.height) > Number(d.width) * 0.8;
};
const kworkShots: Slide[] = kworkReviews.map((r) => ({
  image: r.src,
  title: "Отзыв на Kwork",
  ratio: ratioOf(r.src),
}));
const reviewVideos = reviews.flatMap((r) => (r.type === "video" ? [r.video] : []));

function ReviewCard({ r }: { r: Review }) {
  return (
    <figure className={`review card ${r.type}`}>
      {r.type === "video" && <Thumb video={r.video} list={reviewVideos} place="reviews" />}
      {r.type === "shot" && (
        <Shot
          src={r.src}
          alt={`Отзыв: ${r.name}, ${r.role}`}
          ratio={r.ratio}
          list={shots}
          place="reviews"
        />
      )}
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
  const kwork = useStrip();
  const seen = useSeen("reviews_view");
  return (
    <section id="reviews" className="block reviews" ref={seen}>
      <div className="rail strip-head">
        <h2 className="t1">Что говорят клиенты</h2>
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
      <div className="kwork">
        <h3 className="t2 rail">И ещё 1800+ отзывов на Kwork</h3>
        <div className="strip-wrap">
          <div
            className="kwork-strip"
            ref={kwork.ref}
            tabIndex={0}
            role="group"
            aria-label="Отзывы на Kwork"
          >
            {kworkReviews.map((r) => (
              <div key={r.src} className={isTall(r.src) ? "long" : ""}>
                <Shot
                  src={r.src}
                  alt={r.alt}
                  ratio={ratioOf(r.src)}
                  list={kworkShots}
                  place="kwork"
                />
              </div>
            ))}
          </div>
          <Arrows go={kwork.go} what="Отзывы на Kwork" />
          <StripBar />
        </div>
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
        <h2 className="t1">{process.title}</h2>
        <p className="lead">{process.lead}</p>
        <ol>
          {process.steps.map((s) => (
            <li key={s.title} className="card">
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Живые фото с работы */
export function Backstage({ only }: { only?: number[] }) {
  const items = only ? only.map((i) => backstage.items[i]) : backstage.items;
  return (
    <section className="block shots">
      <div className="rail">
        <h2 className="t1">{backstage.title}</h2>
        <ul className={`backstage ${only ? "in-row" : ""}`}>
          {items.map((x) => (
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
        <h2 className="t1">{title}</h2>
        <div className="card faq-card">
          {items.map((f) => (
            <details key={f.q} data-group="faq">
              <summary>
                <h3>{f.q}</h3>
                <Icon name="chevron" />
              </summary>
              <div className="answer">
                {[f.a].flat().map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
