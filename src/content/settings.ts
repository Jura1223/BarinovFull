/**
 * Настройки, которые меняются в одном месте. Пустая строка = функция выключена.
 * Инструкция: docs/analytics.md
 */
export const settings = {
  /** Номер счётчика Яндекс Метрики, например "12345678". Пока пусто, скрипт Метрики не загружается вообще. */
  metrikaId: "",
  /** Запись посещений (Вебвизор). Работает только вместе с metrikaId. */
  webvisor: true,

  /** Коды подтверждения прав: Яндекс Вебмастер и Google Search Console (только значение content). */
  yandexVerification: "",
  googleVerification: "",

  /** Публичная ссылка на подборку отзывов в Telegram. Пока пусто, ссылка «Больше отзывов в Telegram» не показывается. */
  telegramReviewsUrl: "https://t.me/+wJABemsRSvEzYWQy",

  /** Дата последнего существенного изменения текстов: попадает в sitemap.xml. */
  contentUpdated: "2026-12-24",
};
