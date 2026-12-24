import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import type { Video } from "@/content/site";
import { settings } from "@/content/settings";
import { track } from "@/lib/analytics";
import { Icon } from "./ui";

/** Что умеет показывать просмотрщик: ролик или картинку (скриншот отзыва, доказательство). */
export type Slide = Video | { image: string; title: string; ratio: string };
type Open = { slides: Slide[]; index: number; place: string };

const Ctx = createContext<(slides: Slide[], index: number, place: string) => void>(() => {});
export const useViewer = () => useContext(Ctx);

const isImage = (s: Slide): s is Extract<Slide, { image: string }> => "image" in s;

/** Есть ли у ролика источник. Без источника показываем просто кадр, без кнопки воспроизведения. */
export const playable = (v: Video) => Boolean(ownFile(v) || v.vk || v.yt);

/** Адрес своей копии ролика: файл сайта или файл в подключённом хранилище. */
const ownFile = (v: Video) =>
  v.file ?? (v.own && settings.videoBase ? settings.videoBase + v.own : undefined);

export function ViewerProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState<Open | null>(null);
  // history.back срабатывает не сразу. Второй вызов подряд увёл бы человека с сайта, поэтому закрываем один раз
  const closing = useRef(false);

  const show = useCallback((slides: Slide[], index: number, place: string) => {
    // Запись в истории: кнопка «Назад» на телефоне закрывает просмотр, а не сайт
    // Без manual браузер при возврате прокручивал бы страницу к якорю из адреса (#slon и т. п.)
    history.scrollRestoration = "manual";
    history.pushState({ viewer: true }, "");
    setOpen({ slides, index, place });
  }, []);

  useEffect(() => {
    const onPop = () => {
      closing.current = false;
      setOpen(null);
      requestAnimationFrame(() => (history.scrollRestoration = "auto"));
    };
    addEventListener("popstate", onPop);
    return () => removeEventListener("popstate", onPop);
  }, []);

  const close = useCallback(() => {
    if (closing.current) return;
    if (!history.state?.viewer) return setOpen(null);
    closing.current = true;
    history.back();
  }, []);

  return (
    <Ctx.Provider value={show}>
      {children}
      {open && (
        <Viewer {...open} onClose={close} onIndex={(index) => setOpen({ ...open, index })} />
      )}
    </Ctx.Provider>
  );
}

function Viewer({
  slides,
  index,
  place,
  onClose,
  onIndex,
}: Open & { onClose: () => void; onIndex: (i: number) => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const many = slides.length > 1;
  const slide = slides[index];
  const go = (d: number) => many && onIndex((index + d + slides.length) % slides.length);
  const goRef = useRef(go);
  goRef.current = go;

  // Свой курсор и подпись «Смотреть» отдыхают, пока открыт просмотр. Событие сбрасывает подпись
  // сразу, даже если мышь неподвижна: на открытии и на закрытии
  useLayoutEffect(() => {
    document.documentElement.classList.add("viewing");
    dispatchEvent(new Event("viewer-toggle"));
    return () => {
      document.documentElement.classList.remove("viewing");
      dispatchEvent(new Event("viewer-toggle"));
    };
  }, []);

  useEffect(() => {
    const root = document.getElementById("root")!;
    const back = document.activeElement as HTMLElement | null;
    // Фокус возвращаем тем, кто открыл с клавиатуры. После клика мышью он мешал бы: пробел снова открывал ролик вместо прокрутки
    const byKey = Boolean(back?.matches(":focus-visible"));
    // Мышь: страницу не блокируем. Крутанул колесо, и просмотр закрылся, а страница поехала дальше.
    // Над плеером VK колесо видит только сам плеер, но прокрутка страницы под ним всё равно происходит, её и ловим.
    const mouse = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const scroll = document.documentElement.style.overflow;
    // Страница могла ещё доезжать, когда ролик открыли: ждём, пока остановится, и считаем уже от этой точки
    let base = scrollY;
    let last = performance.now();
    let calm = false;
    const onScroll = () => {
      const now = performance.now();
      calm ||= now - last > 180;
      last = now;
      if (!calm) base = scrollY;
      else if (Math.abs(scrollY - base) > 24) onClose();
    };
    root.inert = true;
    if (mouse) addEventListener("scroll", onScroll, { passive: true });
    else document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") goRef.current(1);
      if (e.key === "ArrowLeft") goRef.current(-1);
    };
    addEventListener("keydown", onKey);
    return () => {
      root.inert = false;
      document.documentElement.style.overflow = scroll;
      removeEventListener("scroll", onScroll);
      removeEventListener("keydown", onKey);
      if (byKey || !mouse) back?.focus({ preventScroll: true });
    };
  }, [onClose]);

  const [w, h] = (slide.ratio ?? "9/16").split("/").map(Number);

  const arrow = (d: 1 | -1) => (
    <button
      type="button"
      className={`round viewer-arrow ${d > 0 ? "next" : "prev"}`}
      onClick={() => go(d)}
      aria-label={d > 0 ? "Следующее" : "Предыдущее"}
    >
      <Icon name={d > 0 ? "right" : "left"} />
    </button>
  );

  return createPortal(
    <div
      className={`viewer ${w > h * 1.2 ? "wide" : ""}`}
      style={{ "--r": w / h } as CSSProperties}
      role="dialog"
      aria-modal="true"
      aria-label={slide.title}
      onTouchStart={(e) => (start.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
      onTouchEnd={(e) => {
        const s = start.current;
        start.current = null;
        if (!s) return;
        const dx = e.changedTouches[0].clientX - s.x;
        const dy = e.changedTouches[0].clientY - s.y;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) go(dx < 0 ? 1 : -1);
        else if (dy > 90 && dy > Math.abs(dx) * 1.4) onClose();
      }}
    >
      <div className="viewer-bar">
        <span className="viewer-count">{many ? `${index + 1} из ${slides.length}` : ""}</span>
        <button
          ref={closeRef}
          type="button"
          className="round"
          onClick={onClose}
          aria-label="Закрыть"
        >
          <Icon name="close" />
        </button>
      </div>

      <div className="viewer-stage" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <div className="viewer-frame">
          {isImage(slide) ? (
            <img key={slide.image} src={slide.image} alt={slide.title} />
          ) : (
            <Player key={slide.title + index} video={slide} place={place} />
          )}
        </div>
      </div>

      <div className="viewer-foot">
        {many && arrow(-1)}
        <p>{slide.title}</p>
        {many && arrow(1)}
      </div>
    </div>,
    document.body,
  );
}

/* ---------- Плеер ---------- */

type VkState = { time?: number; duration?: number };
type VkPlayer = { on: (e: string, cb: (s: VkState) => void) => void };
type VkApi = { VideoPlayer: (f: HTMLIFrameElement) => VkPlayer };

let vkApi: Promise<VkApi> | null = null;
/** Официальный скрипт VK для событий плеера: старт и просмотренное время. */
function loadVk() {
  vkApi ??= new Promise((ok, fail) => {
    const s = document.createElement("script");
    s.src = "https://vk.com/js/api/videoplayer.js";
    s.async = true;
    s.onload = () => ok((window as unknown as { VK: VkApi }).VK);
    s.onerror = fail;
    document.head.appendChild(s);
  });
  return vkApi;
}

function Player({ video, place }: { video: Video; place: string }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [ready, setReady] = useState(false);
  const [slow, setSlow] = useState(false);
  // Своя копия не открылась, а запасной вариант есть: играем его
  const [failed, setFailed] = useState(false);
  const file = failed ? undefined : ownFile(video);
  const spare = Boolean(video.vk || video.yt);
  const own = useRef<HTMLVideoElement>(null);
  const key = video.vk ?? video.yt ?? video.file ?? "";
  const params = { video: key, place };

  const progress = (time: number, duration: number) => {
    if (!duration) return;
    if (time / duration >= 0.5) track("video_50", params, key);
    if (time / duration >= 0.9) track("video_90", params, key);
  };
  const started = () => track("video_start", params, key);

  useEffect(() => {
    track("video_open", params);
    const t = window.setTimeout(() => setSlow(true), 9000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!file || !spare) return;
    // За 12 секунд не пришло даже начало файла: хранилище недоступно
    const t = window.setTimeout(() => own.current?.readyState === 0 && setFailed(true), 12000);
    return () => clearTimeout(t);
  }, [file, spare]);

  if (file)
    return (
      <video
        ref={own}
        src={file}
        onError={() => spare && setFailed(true)}
        poster={video.poster}
        controls
        autoPlay
        playsInline
        loop
        onPlaying={started}
        onTimeUpdate={(e) => progress(e.currentTarget.currentTime, e.currentTarget.duration)}
      />
    );

  const [oid, vid] = (video.vk ?? "").split("_");
  // loop=1 из документации VK: ролик идёт по кругу и не доходит до экрана с чужими видео
  const src = video.vk
    ? `https://vk.com/video_ext.php?oid=${oid}&id=${vid}&hd=2&autoplay=1&loop=1&js_api=1`
    : `https://www.youtube-nocookie.com/embed/${video.yt}?autoplay=1&rel=0&playsinline=1`;
  const direct = video.vk
    ? `https://vk.com/video${video.vk}`
    : `https://www.youtube.com/watch?v=${video.yt}`;

  return (
    <>
      <img className="viewer-poster" src={video.poster} alt="" />
      {!ready && <span className="spinner" aria-hidden />}
      <iframe
        ref={frame}
        src={src}
        title={video.title}
        className={ready ? "on" : ""}
        allow="autoplay; encrypted-media; fullscreen; picture-in-picture; screen-wake-lock"
        allowFullScreen
        onLoad={() => {
          // YouTube не сообщает о старте без своего скрипта. Загрузку окна за просмотр не выдаём
          if (!video.vk) return setReady(true);
          // Обложка держится, пока ролик не пошёл. Запрещён автозапуск: через 2,5 с покажем кнопку VK
          window.setTimeout(() => setReady(true), 2500);
          loadVk()
            .then((VK) => {
              if (!frame.current) return;
              const p = VK.VideoPlayer(frame.current);
              p.on("started", started);
              p.on("timeupdate", (s) => {
                if (s.time) {
                  setReady(true);
                  started();
                }
                progress(s.time ?? 0, s.duration ?? 0);
              });
            })
            .catch(() => {});
        }}
      />
      {slow && !ready && (
        <a className="viewer-direct" href={direct} target="_blank" rel="noopener noreferrer">
          Долго загружается? Открыть {video.vk ? "во ВКонтакте" : "на YouTube"}
        </a>
      )}
    </>
  );
}
