import { useEffect, useRef } from "react";
import { drafts, hero } from "@/content/site";
import { startPlayhead } from "@/lib/playhead";
import { Icon, TgButton } from "./ui";

export function Hero() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!document.documentElement.classList.contains("fx")) return;
    return startPlayhead(box.current!);
  }, []);

  return (
    <section className="hero">
      <div className="rail hero-grid">
        <div className="portrait" ref={box} data-cursor="Двигайте линию">
          <picture>
            <source type="image/avif" srcSet="/images/site/portrait-hero-640.avif 640w, /images/site/portrait-hero.avif 956w" sizes="(min-width: 1000px) 48vw, 118vw" />
            <img
              src="/images/site/portrait-hero.webp"
              srcSet="/images/site/portrait-hero-640.webp 640w, /images/site/portrait-hero.webp 956w"
              sizes="(min-width: 1000px) 48vw, 118vw"
              alt="Юрий Баринов, контент-продюсер и режиссёр монтажа"
              width={956}
              height={915}
              fetchPriority="high"
            />
          </picture>
          {/* Свет бежит по кольцу за головой. Маска прячет его там, где кольцо закрыто волосами и плечами */}
          <svg className="ring" viewBox="0 0 956 915" aria-hidden>
            <defs>
              <mask id="behind">
                <rect width="956" height="915" fill="#fff" />
                <path d="M282 235 C275 90 340 30 440 32 C545 34 590 90 584 215 Z" fill="#000" />
                <path d="M92 915 L118 735 C130 640 160 590 200 560 L760 520 C850 560 868 640 884 668 L925 915 Z" fill="#000" />
              </mask>
              <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="7" />
              </filter>
            </defs>
            <g mask="url(#behind)" fill="none" stroke="#ff8a3a" strokeLinecap="round">
              <circle className="comet" cx="475" cy="510" r="436" pathLength="100" strokeWidth="9" filter="url(#soft)" opacity=".75" />
              <circle className="comet" cx="475" cy="510" r="436" pathLength="100" strokeWidth="2.2" stroke="#ffd0a8" />
            </g>
          </svg>
          {/* Тот же кадр «как с камеры»: серый и без света. Видно справа от линии */}
          <img className="raw" src="/images/site/portrait-raw.webp" srcSet="/images/site/portrait-raw-640.webp 640w, /images/site/portrait-raw.webp 956w" sizes="(min-width: 1000px) 48vw, 118vw" alt="" width={956} height={915} fetchPriority="low" />
          <span className="playhead" aria-hidden>
            <i>После монтажа</i>
            <i>Исходник</i>
            <b>
              <Icon name="left" />
              <Icon name="right" />
            </b>
          </span>
        </div>

        <div className="hero-text">
          <p className="hero-who">
            <b className="name">{hero.name}</b>
            {hero.role}
          </p>
          <h1 className="t0">
            {hero.title.map((l) => (
              <span key={l}>{l} </span>
            ))}
          </h1>
          <p className="hero-sub">{hero.sub}</p>
          <div className="hero-cta">
            <TgButton goal="tg_hero" draft={drafts.project}>
              Обсудить проект
            </TgButton>
            <a href="#works" className="btn line">
              <Icon name="play" />
              <span>Смотреть работы</span>
            </a>
          </div>
        </div>

        <dl className="facts glass">
          {hero.facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
