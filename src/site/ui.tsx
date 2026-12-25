import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { Video, Voice } from "@/content/site";
import { contacts } from "@/content/site";
import sizes from "@/content/image-sizes.json";
import { track } from "@/lib/analytics";
import { tg } from "@/lib/paths";
import { telegramPath, vkPath } from "./brand-icons";
import { playable, useViewer, type Slide } from "./Viewer";

/* ---------- Значки ---------- */

const STROKES = {
  close: "M5 5l14 14M19 5L5 19",
  left: "M15 4l-8 8 8 8",
  right: "M9 4l8 8-8 8",
  out: "M7 17L17 7M8 7h9v9",
  chevron: "M5 9l7 7 7-7",
};
export function Icon({
  name,
  className = "",
}: {
  name: keyof typeof STROKES | "play" | "pause" | "telegram" | "vk";
  className?: string;
}) {
  const fill = {
    play: "M7 4.5v15l13-7.5z",
    pause: "M7 5h3.6v14H7zM13.4 5H17v14h-3.6z",
    telegram: telegramPath,
    vk: vkPath,
  } as Record<string, string>;
  const d = fill[name];
  return (
    <svg viewBox="0 0 24 24" className={`icon ${className}`} aria-hidden>
      {d ? (
        <path d={d} fill="currentColor" />
      ) : (
        <path
          d={STROKES[name as keyof typeof STROKES]}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
      )}
    </svg>
  );
}

/* ---------- Картинка с размерами из каталога: страница не прыгает при загрузке ---------- */

export function dims(src: string) {
  const d = (sizes as Record<string, number[]>)[src.slice(src.indexOf("/images/"))];
  return d ? { width: d[0], height: d[1] } : {};
}
export function Img({
  src,
  alt,
  className,
  style,
  eager = false,
}: {
  src: string;
  alt: string;
  className?: string;
  style?: CSSProperties;
  /** Картинка видна сразу при открытии: грузим её первой, а не по мере прокрутки */
  eager?: boolean;
}) {
  return (
    <img
      src={src}
      alt={alt}
      {...dims(src)}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
      className={className}
      style={style}
    />
  );
}

/* ---------- Ссылки ---------- */

/** Кнопка в Telegram с готовым черновиком. goal: откуда нажали, уходит в Метрику. */
export function TgButton({
  children,
  draft,
  goal,
  detail,
  kind = "solid",
  className = "",
}: {
  children: ReactNode;
  draft?: string;
  goal: string;
  detail?: string;
  kind?: "solid" | "line" | "ghost" | "text";
  className?: string;
}) {
  return (
    <a
      href={tg(draft)}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn ${kind} ${className}`}
      onClick={() => track(goal, detail ? { place: detail } : undefined)}
    >
      {kind !== "text" && <Icon name="telegram" />}
      <span>{children}</span>
    </a>
  );
}

export function Out({
  href,
  children,
  goal,
}: {
  href: string;
  children: ReactNode;
  goal?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="out"
      onClick={() => goal && track(goal)}
    >
      <span>{children}</span>
      <Icon name="out" />
    </a>
  );
}

export const contactLinks = [
  {
    label: "Telegram",
    value: "@yurabarinov",
    href: contacts.telegram,
    icon: "telegram" as const,
    goal: "tg_contacts",
  },
  {
    label: "ВКонтакте",
    value: "vk.ru/jurabarinov",
    href: contacts.vk,
    icon: "vk" as const,
    goal: "vk_click",
  },
];

/* ---------- Превью видео и скриншоты ---------- */

/** Кусок ролика поверх обложки. Проявляется, когда уже играет; не запустился, значит остаётся обложка. */
function Loop({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current!;
    v.muted = true;
    // Пока ленту крутят, ничего не грузим
    const t = setTimeout(() => {
      v.src = src;
      v.play().then(
        () => v.classList.add("on"),
        () => {},
      );
    }, 350);
    return () => {
      clearTimeout(t);
      v.removeAttribute("src");
      v.load();
    };
  }, [src]);
  return <video ref={ref} className="loop" muted loop playsInline preload="none" aria-hidden />;
}

export function Thumb({
  video,
  list,
  slides: mixed,
  place,
  hint,
  tag,
  eager,
  live,
  className = "",
}: {
  video: Video;
  list?: Video[];
  /** Готовый набор для просмотра, если в нём не только ролики */
  slides?: Slide[];
  place: string;
  hint?: string;
  /** Метка в углу обложки: «До», «После» */
  tag?: string;
  eager?: boolean;
  /** Обложка оживает: короткий кусок ролика без звука */
  live?: boolean;
  className?: string;
}) {
  const open = useViewer();
  if (!playable(video))
    return (
      <span className={`thumb still ${className}`}>
        <Img src={video.poster} alt={video.title} />
      </span>
    );
  const slides: Slide[] = mixed ?? (list ?? [video]).filter(playable);
  return (
    <button
      type="button"
      className={`thumb ${className}`}
      data-cursor="Смотреть"
      onClick={() => open(slides, slides.indexOf(video), place)}
      aria-label={`Смотреть: ${video.title}`}
    >
      <Img src={video.poster} alt={video.title} eager={eager} />
      {live && video.loop && <Loop src={video.loop} />}
      {video.views && (
        <span className="views">
          {video.views}
          <i> просмотров</i>
        </span>
      )}
      {tag && <span className="tag">{tag}</span>}
      {hint && <span className="hint">{hint}</span>}
      <span className="play" aria-hidden>
        <Icon name="play" />
      </span>
    </button>
  );
}

/** thumb: крупно обрезанная версия для страницы, по нажатию откроется целый скриншот src. */
export function Shot({
  src,
  thumb,
  alt,
  ratio,
  list,
  className = "",
  place = "photo",
}: {
  src: string;
  thumb?: string;
  alt: string;
  ratio: string;
  list?: Slide[];
  className?: string;
  place?: string;
}) {
  const open = useViewer();
  const slides = list ?? [{ image: src, title: alt, ratio }];
  const i = Math.max(
    0,
    slides.findIndex((s) => "image" in s && s.image === src),
  );
  return (
    <button
      type="button"
      className={`shot ${className}`}
      data-cursor="Увеличить"
      onClick={() => {
        track("image_open", { place });
        open(slides, i, "shot");
      }}
      aria-label={`Увеличить: ${alt}`}
    >
      <Img src={thumb ?? src} alt={alt} />
    </button>
  );
}

/* ---------- Голосовой отзыв ---------- */

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export function VoicePlayer({ voice, name }: { voice: Voice; name: string }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [rate, setRate] = useState(1);
  const total = voice.seconds;

  // Одновременно играет только одно голосовое
  useEffect(() => {
    const stop = (e: Event) =>
      (e as CustomEvent).detail !== audio.current && audio.current?.pause();
    addEventListener("voice-play", stop);
    return () => removeEventListener("voice-play", stop);
  }, []);

  const toggle = () => {
    const a = audio.current!;
    if (!a.paused) return a.pause();
    dispatchEvent(new CustomEvent("voice-play", { detail: a }));
    a.playbackRate = rate;
    void a.play();
    track("voice_play", { name });
  };
  const seek = (v: number) => {
    audio.current!.currentTime = v;
    setTime(v);
  };

  return (
    <div className="player">
      <audio
        ref={audio}
        src={voice.file}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setTime(0)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
      />
      <button
        type="button"
        className="round solid"
        onClick={toggle}
        aria-label={`${playing ? "Пауза" : "Слушать"}: голосовой отзыв, ${name}`}
      >
        <Icon name={playing ? "pause" : "play"} />
      </button>
      <div className="wave">
        <div aria-hidden>
          {voice.peaks.map((p, i) => (
            <i
              key={i}
              className={i / voice.peaks.length < time / total ? "on" : ""}
              style={{ height: `${p}%` }}
            />
          ))}
        </div>
        <input
          type="range"
          min={0}
          max={total}
          step={0.5}
          value={time}
          onChange={(e) => seek(Number(e.target.value))}
          aria-label="Перемотка"
        />
      </div>
      <span className="voice-time">{mmss(time || total)}</span>
      <button
        type="button"
        className="rate"
        aria-label={`Скорость ${rate}`}
        onClick={() => {
          const r = rate === 1 ? 1.5 : rate === 1.5 ? 2 : 1;
          setRate(r);
          audio.current!.playbackRate = r;
        }}
      >
        {String(rate).replace(".", ",")}×
      </button>
    </div>
  );
}
