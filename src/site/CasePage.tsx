import type { CSSProperties } from "react";
import { vorontsov, type Video } from "@/content/site";
import { vorontsovPage as p } from "@/content/cases";
import { href } from "@/lib/paths";
import { BackHome, Frame } from "./Frame";
import { Growth, Slider } from "./sections";
import { Icon, Img, Shot, TgButton, Thumb } from "./ui";

/** Отдельная страница кейса. Главная остаётся самостоятельной, здесь та же история подробнее. */
export function CasePage() {
  const v = vorontsov;
  const reels: Video[] = [v.before15, ...v.videos!];
  return (
    <Frame slug={p.slug} contactDraft={p.draft}>
      <section className="page-head with-photo case-page-head">
        <div className="rail">
          <div>
            <BackHome />
            <h1 className="t0">{p.h1}</h1>
            <p className="lead">{p.lead}</p>
            <TgButton goal="tg_case" detail={p.slug} draft={p.draft}>
              Обсудить похожий проект
            </TgButton>
          </div>
          <figure className="side-photo">
            <Img
              src={v.photo!}
              alt={`${v.name}, ${v.role}`}
              style={{ aspectRatio: "1/1.1" } as CSSProperties}
              eager
            />
            <figcaption>
              <b className="name">{v.name}</b>
              <br />
              {v.role}
            </figcaption>
          </figure>
        </div>
      </section>

      <div className="rail case-page">
        <ul className="tiles lead-first">
          {p.tiles.map((t) => (
            <li key={t.label} className="card">
              <b className="num">{t.value}</b>
              <span>{t.label}</span>
            </li>
          ))}
        </ul>

        <section className="case-part">
          <h2 className="t2">{p.start.title}</h2>
          <div className="prose">
            <p>{p.start.text}</p>
            <ul className="ticks">
              {v.before!.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="case-part">
          <h2 className="t2">{p.saw.title}</h2>
          <div className="prose">
            {p.saw.text.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        </section>

        <section>
          <h2 className="t2">{p.reels.title}</h2>
          <p className="lead case-lead">{p.reels.text}</p>
          <Slider>
            {reels.map((x, i) => (
              <Thumb
                key={x.title}
                video={x}
                list={reels}
                place="page_vorontsov"
                tag={i ? "После" : "До"}
                className={i ? "" : "old"}
              />
            ))}
          </Slider>
        </section>

        <section className="case-part">
          <h2 className="t2">{p.voice.title}</h2>
          <div className="prose">
            {p.voice.text.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        </section>

        <section>
          <h2 className="t2">{p.growth.title}</h2>
          <Growth />
          <ul className="tiles case-nets">
            {p.growth.nets.map((n) => (
              <li key={n.label} className="card">
                <b className="num">{n.value}</b>
                <span>{n.label}</span>
              </li>
            ))}
          </ul>
          <p className="muted case-note">{p.growth.note}</p>
        </section>

        <section className="case-part">
          <div>
            <h2 className="t2">{p.look.title}</h2>
            <div className="prose">
              {p.look.text.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </div>
          <Shot {...p.look.shot} />
        </section>

        <section className="case-part card case-money">
          <h2 className="t2">
            <span>12&nbsp;млн&nbsp;₽</span> за один запуск
          </h2>
          <div className="prose">
            {p.launch.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        </section>

        <section>
          <h2 className="t2">{p.extra.title}</h2>
          <ul className="case-extra">
            {p.extra.items.map((x) => (
              <li key={x.src}>
                <Shot src={x.src} alt={x.alt} ratio={x.ratio} />
                <p>{x.caption}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="case-part">
          <h2 className="t2">Что делал я</h2>
          <ul className="ticks">
            {v.done!.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </section>

        <section className="case-part case-review">
          <div>
            <h2 className="t2">Что говорит Игорь</h2>
            <blockquote>
              «Если хотите реально офигенного рилсмейкера себе, Юра это тот, кто вам нужен.»
            </blockquote>
          </div>
          <Thumb video={v.review!} place="page_vorontsov" className="tall" />
        </section>

        <nav className="next-links" aria-label="Ещё на сайте">
          {p.next.map((n) => (
            <a key={n.to} className="card" href={href(n.to)}>
              <span className="t3">{n.label}</span>
              <Icon name="right" />
            </a>
          ))}
        </nav>
      </div>
    </Frame>
  );
}
