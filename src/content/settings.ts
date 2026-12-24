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
  telegramReviewsUrl: "",

  /**
   * Адрес хранилища со своими копиями роликов, со слешем в конце. Пока пусто, ролики с полем own играют из VK.
   * На своём компьютере задаётся в .env.local: VITE_VIDEO_BASE=/own-video/. Подробнее: docs/video.md
   */
  videoBase: (import.meta.env.VITE_VIDEO_BASE as string | undefined) ?? "",

  /** Дата последнего существенного изменения текстов: попадает в sitemap.xml. */
  contentUpdated: "2026-12-24",
};
