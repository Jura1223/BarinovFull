import { settings } from "@/content/settings";

/**
 * События для Яндекс Метрики. Без номера счётчика (settings.metrikaId) функции просто ничего не делают.
 * В параметрах нет персональных данных: только место на странице, кейс или номер ролика.
 * Проверка без счётчика: открыть сайт с ?debug=goals, события появятся в консоли браузера.
 */
type Params = Record<string, string | number>;
declare global {
  interface Window {
    ym?: ((...a: unknown[]) => void) & { a?: unknown[]; l?: number };
  }
}

const id = Number(settings.metrikaId) || 0;
let debug = false;

const AI_SOURCES: [RegExp, string][] = [
  [/chatgpt\.com|openai/i, "chatgpt"],
  [/perplexity/i, "perplexity"],
  [/gemini\.google|bard\.google/i, "gemini"],
  [/copilot\.microsoft/i, "copilot"],
  [/claude\.ai/i, "claude"],
  [/alice\.yandex|ya\.ru\/alisa/i, "alice"],
  [/deepseek/i, "deepseek"],
];

export function initAnalytics() {
  debug = /[?&]debug=goals/.test(location.search);
  if (!id) return;
  const w = window;
  w.ym =
    w.ym ||
    function (...a: unknown[]) {
      (w.ym!.a = w.ym!.a || []).push(a);
    };
  w.ym.l = Date.now();
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://mc.yandex.ru/metrika/tag.js";
  document.head.appendChild(s);
  w.ym(id, "init", {
    clickmap: true,
    trackLinks: true,
    accurateTrackBounce: true,
    webvisor: settings.webvisor,
  });

  const from = new URLSearchParams(location.search).get("utm_source") + " " + document.referrer;
  const ai = AI_SOURCES.find(([re]) => re.test(from));
  if (ai) w.ym(id, "params", { ai_source: ai[1] });
}

const once = new Set<string>();

/** Отправить цель. onceKey: не отправлять повторно за один просмотр страницы. */
export function track(goal: string, params?: Params, onceKey?: string) {
  if (onceKey) {
    if (once.has(goal + onceKey)) return;
    once.add(goal + onceKey);
  }
  if (debug) console.info("[цель]", goal, params ?? "");
  if (id && window.ym) window.ym(id, "reachGoal", goal, params);
}
