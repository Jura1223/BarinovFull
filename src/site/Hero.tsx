import { useRef, type CSSProperties } from "react";
import { useHeroMotion } from "@/lib/fx";
import { drafts, hero } from "@/content/site";
import { Icon, TgButton } from "./ui";

/** Правая половина кольца, снизу вверх */
const ARC = "M475 946 A436 436 0 0 0 475 74";

export function Hero() {
  const box = useRef<HTMLElement>(null);
  const sparks = useRef<HTMLCanvasElement>(null);
  useHeroMotion(box, sparks);
  return (
    <section className="hero" ref={box}>
      <canvas className="sparks" ref={sparks} aria-hidden />
      <div className="rail hero-grid">
        <div className="portrait">
          <picture>
            <source
              type="image/avif"
              srcSet="/images/site/portrait-hero-640.avif 640w, /images/site/portrait-hero.avif 956w"
              sizes="(min-width: 1000px) 48vw, 118vw"
            />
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
                <path
                  d="M92 915 L118 735 C130 640 160 590 200 560 L760 520 C850 560 868 640 884 668 L925 915 Z"
                  fill="#000"
                />
              </mask>
              <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="7" />
              </filter>
            </defs>
            <g mask="url(#behind)" fill="none" stroke="#ff8a3a" strokeLinecap="round">
              {/* Кольцо разгорается снизу двумя дугами и сходится за головой */}
              {[1, -1].map((side) => (
                <g key={side} transform={side < 0 ? "matrix(-1 0 0 1 950 0)" : undefined}>
                  <path
                    className="arc glow"
                    d={ARC}
                    pathLength="100"
                    strokeWidth="16"
                    filter="url(#soft)"
                  />
                  <path
                    className="arc"
                    d={ARC}
                    pathLength="100"
                    strokeWidth="2.4"
                    stroke="#ffb27a"
                  />
                </g>
              ))}
              <circle
                className="comet"
                cx="475"
                cy="510"
                r="436"
                pathLength="100"
                strokeWidth="9"
                filter="url(#soft)"
                opacity=".75"
              />
              <circle
                className="comet"
                cx="475"
                cy="510"
                r="436"
                pathLength="100"
                strokeWidth="2.2"
                stroke="#ffd0a8"
              />
            </g>
          </svg>
        </div>

        <div className="hero-text">
          {/* Имя и роль уже видны в шапке. Здесь они остаются для поиска и программ чтения с экрана */}
          <p className="sr">
            {hero.name}, {hero.role}
          </p>
          <h1 className="t0">
            {hero.title.map((l, i) => (
              <span
                key={l}
                style={{ "--i": i } as CSSProperties}
                className={l === hero.accent ? "accent" : undefined}
              >
                {l}{" "}
              </span>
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

        <Facts />
      </div>
    </section>
  );
}

/** Главные цифры в один ряд. */
export function Facts({ className = "" }: { className?: string }) {
  return (
    <dl className={`facts ${className}`}>
      {hero.facts.map((f) => (
        <div key={f.label}>
          <dt>{f.label}</dt>
          <dd>{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}
