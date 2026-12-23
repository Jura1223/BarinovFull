import { faq } from "@/content/site";
import { about, daryaCase, servicePages, type ServicePage } from "@/content/pages";
import { hero } from "@/content/site";
import { href } from "@/lib/paths";
import { BackHome, Frame } from "@/site/Frame";
import { Hero } from "@/site/Hero";
import { Brands, Cases, Clients, Faq, People, Process, Projects, Reviews, Services, Works } from "@/site/sections";
import { Icon, TgButton } from "@/site/ui";

/** Каждая страница собирается в отдельный HTML-файл (scripts/prerender.mjs), адрес определяет, что показать. */
export function App({ slug }: { slug: string }) {
  if (slug === "") return <Home />;
  if (slug === "about") return <About />;
  const page = servicePages.find((p) => p.slug === slug);
  return page ? <ServiceView page={page} /> : <NotFound />;
}

/** Порядок блоков главной меняется здесь. */
function Home() {
  return (
    <Frame slug="">
      <Hero />
      <Clients />
      <Cases />
      <Services />
      <Projects />
      <Works />
      <Reviews />
      <Process />
      <Faq items={faq} />
    </Frame>
  );
}

function ServiceView({ page: p }: { page: ServicePage }) {
  return (
    <Frame slug={p.slug} contactDraft={p.draft}>
      <section className="page-head">
        <div className="rail">
          <BackHome />
          <h1 className="t0">{p.h1}</h1>
          <p className="lead">{p.lead}</p>
          <TgButton goal="tg_service" detail={p.goal} draft={p.draft}>
            {p.cta}
          </TgButton>
        </div>
      </section>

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
        </div>
      </section>

      {p.compare && (
        <section className="block">
          <div className="rail two">
            <h2 className="t2">{p.compare.title}</h2>
            <div className="prose">
              {p.compare.text.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="block">
        <div className="rail">
          <h2 className="t1 rv">{p.cases.title}</h2>
          <ul className="case-links">
            {p.cases.items.map((c) => (
              <li key={c.id}>
                <a className="card" href={href(`/#${c.id}`)}>
                  <h3 className="name">{c.name}</h3>
                  <p className="muted">{c.what}</p>
                  <b>{c.result}</b>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {p.showWorks && <Works />}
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
      <section className="page-head">
        <div className="rail">
          <BackHome />
          <h1 className="t0">{a.h1}</h1>
          <p className="lead">{a.lead}</p>
        </div>
      </section>

      <section className="block">
        <div className="rail two">
          <div className="prose">
            {a.text.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
          <div>
            <dl className="facts static">
              {hero.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
            <p className="fine">{a.numbersNote}</p>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="rail">
          <h2 className="t1 rv">Главные кейсы</h2>
          <ul className="case-links">
            {[...servicePages[0].cases.items, daryaCase].map((c) => (
              <li key={c.id}>
                <a className="card" href={href(`/#${c.id}`)}>
                  <h3 className="name">{c.name}</h3>
                  <p className="muted">{c.what}</p>
                  <b>{c.result}</b>
                </a>
              </li>
            ))}
          </ul>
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

      <section className="block">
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
            <p className="lead">{a.niches.items.join(", ")}. И это далеко не всё.</p>
          </div>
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
