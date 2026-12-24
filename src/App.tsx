import { faq } from "@/content/site";
import { about, daryaCase, servicePages, type ServicePage } from "@/content/pages";
import { vorontsovPage } from "@/content/cases";
import type { CSSProperties } from "react";
import { drafts } from "@/content/site";
import { href } from "@/lib/paths";
import { CasePage } from "@/site/CasePage";
import { BackHome, Frame } from "@/site/Frame";
import { Facts, Hero } from "@/site/Hero";
import {
  Backstage,
  Brands,
  Clients,
  Faq,
  Flagship,
  MoreCases,
  People,
  Process,
  Projects,
  Reviews,
  Services,
  Ways,
  Works,
} from "@/site/sections";
import { Icon, Img, Shot, TgButton, Thumb, VoicePlayer } from "@/site/ui";

/** Каждая страница собирается в отдельный HTML-файл (scripts/prerender.mjs), адрес определяет, что показать. */
export function App({ slug }: { slug: string }) {
  if (slug === "") return <Home />;
  if (slug === "about") return <About />;
  if (slug === vorontsovPage.slug) return <CasePage />;
  const page = servicePages.find((p) => p.slug === slug);
  return page ? <ServiceView page={page} /> : <NotFound />;
}

/** Порядок блоков главной меняется здесь. */
function Home() {
  return (
    <Frame slug="">
      <Hero />
      <Clients />
      <Flagship />
      <Services />
      <Works />
      <MoreCases />
      <Projects />
      <Reviews />
      <Process />
      <Backstage />
      <Faq items={faq} />
    </Frame>
  );
}

/** Живое подтверждение справа от заголовка: фото с работы, голосовой отзыв или ролики. */
function Side({ page: p }: { page: ServicePage }) {
  const s = p.side;
  if (s.type === "photo")
    return (
      <figure className="side-photo">
        <Img src={s.src} alt={s.alt} style={{ aspectRatio: s.ratio } as CSSProperties} eager />
        <figcaption>{s.caption}</figcaption>
      </figure>
    );
  if (s.type === "works")
    return (
      <div className="side-works">
        {s.videos.map((v) => (
          <Thumb key={v.title} video={v} list={s.videos} place={p.goal} eager />
        ))}
      </div>
    );
  return (
    <figure className="card side-voice">
      <figcaption>
        <Img src={s.photo} alt={`${s.name}, ${s.role}`} eager />
        <span>
          <b className="name">{s.name}</b>
          <span className="muted">{s.role}</span>
        </span>
      </figcaption>
      <blockquote>«…{s.quote}»</blockquote>
      <VoicePlayer voice={s.voice} name={s.name} />
    </figure>
  );
}

function CaseLinks({ items }: { items: ServicePage["cases"]["items"] }) {
  return (
    <ul className="case-links">
      {items.map((c) => (
        <li key={c.id}>
          <a className="card" href={href(c.page ?? `/#${c.id}`)}>
            {c.photo && <Img src={c.photo} alt="" />}
            <span>
              <h3 className="name">{c.name}</h3>
              <span className="muted">{c.what}</span>
              <b>{c.result}</b>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function Prose({ title, text }: { title: string; text: string[] }) {
  return (
    <section className="block">
      <div className="rail two">
        <h2 className="t2">{title}</h2>
        <div className="prose">
          {text.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceView({ page: p }: { page: ServicePage }) {
  return (
    <Frame slug={p.slug} contactDraft={p.draft}>
      <section className={`page-head with-${p.side.type}`}>
        <div className="rail">
          <div>
            <h1 className="t0">{p.h1}</h1>
            <p className="lead">{p.lead}</p>
            <TgButton goal="tg_service" detail={p.goal} draft={p.draft}>
              {p.cta}
            </TgButton>
          </div>
          <Side page={p} />
        </div>
      </section>

      {p.forWhom && (
        <section className="block">
          <div className="rail for-whom">
            {p.forWhom.map((w) => (
              <div key={w.t} className="card">
                <h2 className="t2">{w.t}</h2>
                <p className="lead">{w.d}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {p.range && (
        <section className="block">
          <div className="rail">
            <h2 className="t1 rv">{p.range.title}</h2>
            <ul className="range">
              {p.range.items.map((r) => (
                <li key={r.t}>
                  <Thumb
                    video={r.video}
                    list={p.range!.items.map((x) => x.video)}
                    place={p.goal}
                    className={r.video.ratio === "16/9" ? "wide" : ""}
                  />
                  <h3 className="t3">{r.t}</h3>
                  <p className="muted">{r.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="block fit">
        <div className="rail two">
          <h2 className="t2">{p.fit.title}</h2>
          <ul className="big-list">
            {p.fit.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </div>
      </section>

      {p.start && (
        <section className="block process">
          <div className="rail">
            <h2 className="t1 rv">{p.start.title}</h2>
            <ol className="four">
              {p.start.items.map((s) => (
                <li key={s.t} className="card">
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      <section className="block services">
        <div className="rail">
          <h2 className="t1 rv">{p.includes.title}</h2>
          <dl className="includes">
            {p.includes.items.map((i) => (
              <div key={i.t} className="sheet">
                <dt className="t3">{i.t}</dt>
                <dd>{i.d}</dd>
              </div>
            ))}
          </dl>
          {p.ways && <Ways />}
        </div>
      </section>

      {p.showWorks && <Works />}
      {p.backstage && <Backstage only={p.backstage} />}

      {p.demo && (
        <section className="block">
          <div className="rail">
            <h2 className="t1 rv">{p.demo.title}</h2>
            <p className="lead demo-note">{p.demo.note}</p>
            <ul className="demo">
              {p.demo.sheets.map((d) => (
                <li key={d.t}>
                  <Shot
                    src={d.image}
                    alt={d.alt}
                    ratio="3/4"
                    list={p.demo!.sheets.map((x) => ({
                      image: x.image,
                      title: x.t,
                      ratio: "3/4",
                    }))}
                  />
                  <h3 className="t3">{d.t}</h3>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {p.bounds && <Prose {...p.bounds} />}
      {p.compare && <Prose {...p.compare} />}

      <section className="block">
        <div className="rail">
          <h2 className="t1 rv">{p.cases.title}</h2>
          <CaseLinks items={p.cases.items} />
        </div>
      </section>

      <Faq items={p.faq} />

      <section className="block next">
        <div className="rail">
          <h2 className="t2">Другие форматы</h2>
          <div className="next-links">
            {p.next.map((n) => (
              <a key={n.slug} className="card" href={href(`/${n.slug}/`)}>
                <span className="t3">{n.label}</span>
                <Icon name="right" />
              </a>
            ))}
          </div>
          <BackHome className="btn ghost" />
        </div>
      </section>
    </Frame>
  );
}

function About() {
  const a = about;
  return (
    <Frame slug="about">
      <section className="page-head with-me">
        <div className="rail">
          <div>
            <h1 className="t0">{a.h1}</h1>
            {a.lead.map((t) => (
              <p key={t} className="lead">
                {t}
              </p>
            ))}
            <TgButton goal="tg_about" draft={drafts.project}>
              Познакомиться в Telegram
            </TgButton>
          </div>
          <picture className="me">
            <source type="image/avif" srcSet="/images/site/portrait-hero.avif" />
            <img
              src="/images/site/portrait-hero.webp"
              alt="Юрий Баринов, контент-продюсер и режиссёр монтажа"
              width={956}
              height={915}
              fetchPriority="high"
            />
          </picture>
        </div>
      </section>

      <Backstage />

      <section className="block">
        <div className="rail two">
          <div>
            <h2 className="t2">{a.approach.title}</h2>
            <Facts className="static" />
            <p className="fine">{a.numbersNote}</p>
          </div>
          <div className="prose">
            {a.approach.text.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="block services">
        <div className="rail two">
          <div>
            <h2 className="t2">{a.camera.title}</h2>
            <ul className="ticks">
              {a.camera.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="t2">{a.niches.title}</h2>
            <p className="lead">{a.niches.text}</p>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="rail">
          <h2 className="t1 rv">Главные кейсы</h2>
          <CaseLinks items={[...servicePages[0].cases.items, daryaCase]} />
        </div>
      </section>

      <Projects all />

      <section className="block">
        <div className="rail">
          <Brands />
        </div>
        <People />
      </section>

      <section className="block services">
        <div className="rail">
          <h2 className="t1 rv">{a.problems.title}</h2>
          <dl className="pairs">
            {a.problems.pairs.map(([q, w]) => (
              <div key={q} className="sheet">
                <dt>{q}</dt>
                <dd>{w}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </Frame>
  );
}

function NotFound() {
  return (
    <Frame slug="404">
      <section className="page-head">
        <div className="rail">
          <h1 className="t0">Такой страницы нет</h1>
          <p className="lead">Возможно, ссылка устарела. Всё главное на первой странице.</p>
          <a className="btn solid" href={href("/")}>
            <span>На главную</span>
          </a>
        </div>
      </section>
    </Frame>
  );
}
