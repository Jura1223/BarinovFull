// Весь редактируемый контент сайта. Картинки лежат в public/images/, аудио в public/audio/.

/* ---------- Типы ---------- */

/**
 * Видео для просмотрщика. Заполняется одно из полей:
 *   file  — свой ролик: "/video/name.mp4" (играет собственный плеер)
 *   vk    — "владелец_номер" из ссылки VK (играет плеер VK без лайков и комментариев)
 *   yt    — код ролика YouTube
 */
export type Video = {
  file?: string;
  vk?: string;
  yt?: string;
  poster: string;
  title: string;
  /** Пропорции кадра: по умолчанию 9/16. */
  ratio?: "9/16" | "1/1" | "16/9";
};

export type Voice = { file: string; seconds: number; peaks: number[] };

export type MainCase = {
  id: string;
  name: string;
  role: string;
  /** Что именно делал: продюсирование, монтаж, консультации… */
  kind: string;
  task?: string;
  before?: string[];
  done?: string[];
  doneMore?: string[];
  result?: string[];
  resultMore?: string[];
  review?: Video;
  /** Будущий видеокейс: достаточно заполнить это поле, и кнопка появится сама. Пока поля нет, ничего не показывается. */
  caseVideo?: Video;
  videos?: Video[];
};

export type Project = {
  id: string;
  name: string;
  role: string;
  kind: string;
  metric: string;
  caption: string;
  points: string[];
  photo?: string;
  shot?: { src: string; alt: string; ratio: string };
  stat?: { src: string; alt: string };
  extra?: { src: string; alt: string; caption: string };
  videos?: Video[];
  voice?: Voice;
  quote?: string;
  links?: { label: string; href: string }[];
};

/* ---------- Контакты и сообщения ---------- */

export const contacts = {
  telegram: "https://t.me/yurabarinov",
  vk: "https://vk.ru/jurabarinov",
  email: "jurabarinovceo@gmail.com",
  channel: "https://t.me/yurareels",
  /** Только для разметки поисковиков (sameAs). На страницах сайта ссылки на Kwork нет. */
  kwork: "https://kwork.ru/user/yurabarinov",
};

/** Черновики сообщений: подставляются в поле ввода Telegram, отправляет их сам человек. */
export const drafts = {
  project: "Юра, здравствуйте! Хочу обсудить проект.\nНиша: \nЧто нужно: \nСсылка на профиль: ",
  promo: "Юра, здравствуйте! Хочу обсудить продвижение блога.\nНиша: \nСсылка на профиль: \nЧто хочу получить: ",
  price: "Юра, здравствуйте! Хочу узнать стоимость.\nЧто нужно: \nСколько роликов: \nСсылка на профиль: ",
  strategy: "Юра, здравствуйте! Хочу обсудить контент-стратегию.\nНиша: \nСсылка на профиль: \nЧто сейчас не устраивает: ",
  editing: "Юра, здравствуйте! Нужны сценарии и монтаж.\nФормат (Reels, Shorts, YouTube): \nСколько роликов: \nЕсть ли исходники: ",
  smm: "Юра, здравствуйте! Нужно ведение соцсетей.\nПлощадки: \nСсылка на профиль: ",
  similar: (name: string) => `Юра, здравствуйте! Посмотрел кейс «${name}», хочу обсудить похожую задачу.\nНиша: \nСсылка на профиль: `,
};

/* ---------- Главная: первый экран ---------- */

export const hero = {
  name: "Юрий Баринов",
  role: "контент-продюсер и режиссёр монтажа",
  title: ["Помогаю экспертам", "и компаниям расти", "через Reels и Shorts"],
  sub: "Беру на себя идеи, сценарии, монтаж и развитие контента. Выстраиваю систему, которая привлекает аудиторию и помогает получать заявки.",
  facts: [
    { value: "5+ лет", label: "в контенте" },
    { value: "8000+", label: "видео создано" },
    { value: "800+ млн", label: "просмотров" },
    { value: "1800+", label: "отзывов на Kwork" },
  ],
};

/* ---------- С кем я работал ---------- */

export const clients: { name: string; role: string; did: string; photo: string; pos?: string; big?: boolean; href?: string }[] = [
  { name: "Игорь Воронцов", role: "Эксперт по здоровью", did: "С 15 до 730 тысяч подписчиков", photo: "/images/people/vorontsov.webp", pos: "50% 20%", big: true, href: "#vorontsov" },
  { name: "Виталий Гогунский", role: "Актёр, Кузя из «Универа»", did: "Полное продюсирование, охваты х3", photo: "/images/people/gogunsky-card.webp", pos: "60% 20%", big: true, href: "#gogunsky" },
  { name: "Тамара Эйдельман", role: "Историк, заслуженный учитель РФ", did: "Shorts на 3,7+ млн просмотров", photo: "/images/people/eidelman.webp", pos: "50% 20%", href: "#eidelman" },
  { name: "Александр Панчин", role: "Биолог, популяризатор науки", did: "Полный цикл Shorts", photo: "/images/people/panchin.webp", pos: "50% 8%", href: "#panchin" },
  { name: "Дарья Плужникова", role: "Участница шоу «Титаны»", did: "Ролики на 20+ млн просмотров", photo: "/images/people/pluzhnikova.jpg", pos: "50% 10%", href: "#pluzhnikova" },
  { name: "Андрей Курпатов", role: "Научпоп-проект «СЛОН»", did: "Монтаж и стиль проекта", photo: "/images/people/kurpatov-card.webp", pos: "50% 0%", href: "#slon" },
  { name: "Павел Воля", role: "Комик, телеведущий", did: "Совместные коллаборации", photo: "/images/people/volya-portrait.webp", pos: "50% 0%" },
  { name: "Максим Вердикт", role: "Эксперт по отношениям", did: "Консультации по контенту", photo: "/images/people/verdict-portrait.webp", pos: "50% 0%", href: "#reviews" },
  { name: "Энтони Американец", role: "YouTube-блогер", did: "14 млн просмотров одного ролика", photo: "/images/people/anthony.webp", pos: "46% 20%", href: "#anthony" },
  { name: "Витус Бритва", role: "Стример", did: "Монтаж для всех соцсетей", photo: "/images/people/britva.webp", pos: "50% 15%", href: "#britva" },
];

export const brands = {
  title: "Бренды и телеканалы",
  names: ["HONOR", "Яндекс Практикум", "Леруа Мерлен", "ТНТ4", "НТВ", "Россия 24", "РБК"],
  note: "Рекламная интеграция для HONOR, промо для Яндекс Практикума, рекламные ролики и видеоконтент для телеканалов.",
};

export const alsoWorked = {
  title: "Ещё работал с",
  groups: [
    { title: "Учёные, эксперты и блогеры", names: ["Алексей Савватеев", "Александр Семихатов", "Вячеслав Дубынин", "Владимир Сурдин", "Станислав Дробышевский", "Ася Казанцева", "Егор Максимов", "Дарья Черняк"] },
    { title: "Музыка и шоу", names: ["Сектор Газа", "Нэнси", "Гарик Богомазов", "Настасья Самбурская", "Андрей Алексин"] },
    { title: "За рубежом", names: ["Валентина Мишина, бодибилдер (США)", "компании из Европы и Америки"] },
  ],
  /** Публичные страницы людей, с которыми работал */
  links: [
    { label: "Павел Воля, Instagram*", href: "https://www.instagram.com/pavelvolyaofficial/" },
    { label: "Максим Вердикт, YouTube", href: "https://www.youtube.com/@МаксимВердикт" },
    { label: "Егор Максимов, YouTube", href: "https://www.youtube.com/@egor_shows" },
  ],
};

/* ---------- Главные кейсы ---------- */

const VK = "1050064932_4562390";
const P = "/images/previewsforvideo/";

export const vorontsov: MainCase = {
  id: "vorontsov",
  name: "Игорь Воронцов",
  role: "Эксперт по здоровью, фитнес-тренер",
  kind: "Рост на Reels",
  before: ["Около 15 000 подписчиков в Instagram*", "Контент выходил бессистемно", "Не было упаковки и единой стратегии", "Доход не рос"],
  done: ["Сделали ставку только на Reels, без рекламы и таргета"],
  result: ["730 000+ подписчиков за год", "Запуски по 7–12 млн ₽ после выхода на большую аудиторию", "Один запуск на 10+ млн ₽ с четырёх Reels", "Топовые ролики по 2–5 млн просмотров"],
  resultMore: ["Коллаборации с 9+ блогерами-миллионниками", "Ролики попадали в «Топор» и другие крупные паблики", "Выпустили собственный мерч", "На аккаунт подписался Влад Топалов"],
  review: { vk: VK + "25", poster: P + "igor-feedback.webp", title: "Видеоотзыв Игоря Воронцова" },
  videos: [
    { vk: VK + "21", poster: P + "igorexamplework1.webp", title: "Reels Игоря Воронцова, 1,2 млн просмотров" },
    { vk: VK + "24", poster: P + "igorexamplework4.webp", title: "Reels Игоря Воронцова, 1,5 млн просмотров" },
    { vk: VK + "23", poster: P + "igorexamplework3.webp", title: "Reels Игоря Воронцова, 3,6 млн просмотров" },
    { vk: VK + "22", poster: P + "igorexamplework2.webp", title: "Reels Игоря Воронцова, 5,9 млн просмотров" },
  ],
};

export const gogunsky: MainCase & { metrics: { value: string; label: string }[]; links: { label: string; href: string }[] } = {
  id: "gogunsky",
  name: "Виталий Гогунский",
  role: "Артист, «Кузя» из «Универа», музыкант VIGO",
  kind: "Полное продюсирование",
  task: "Продвигать концерты и музыкальный образ VIGO, донести мысли артиста до аудитории.",
  before: ["Аудитория часто встречала Виталия хейтом, и его мысли не доходили"],
  done: ["Вёл YouTube и все соцсети артиста: 7 площадок", "Построил контент-стратегию под продвижение концертов", "Писал сценарии, продюсировал и сам монтировал ролики", "Полностью обновил визуал и оформление аккаунтов"],
  doneMore: [
    "Разработал стиль Reels, Shorts и TikTok из собственных съёмок",
    "Делал рекламные и прогревающие ролики для концертов и спецпроектов",
    "Монтировал моушн-сниппеты для треков",
    "Продвигал VIGO как отдельный музыкальный образ",
    "Вёл YouTube: SEO заголовков и упаковка видео",
    "Коллаборации с ТНТ, Матч ТВ и артистами: Азамат Мусагалиев, Денис Дорохов, Мария Кожевникова и другие",
  ],
  result: ["Негатив превратился в активное вовлечение", "Пришла новая аудитория, органические охваты выросли втрое"],
  metrics: [
    { value: "х3", label: "органические охваты" },
    { value: "82%+", label: "удержание на Reels" },
    { value: "500K+", label: "просмотров на роликах" },
    { value: "1M+", label: "на топовых роликах" },
  ],
  links: [
    { label: "Reels 1", href: "https://www.instagram.com/p/DYxEg3BiXSR/" },
    { label: "Reels 2", href: "https://www.instagram.com/p/DY4B-R3iKus/" },
    { label: "Reels 3", href: "https://www.instagram.com/p/DY9nIeaoXyG/" },
    { label: "Reels 4", href: "https://www.instagram.com/p/DYsejbXN0il/" },
  ],
};

export const butuzov: MainCase & { from: string; to: string } = {
  id: "butuzov",
  name: "Павел Бутузов",
  role: "Психолог, психотерапевт",
  kind: "Развитие экспертного блога",
  before: ["Профиль был сложным и неинтуитивным", "Прирост подписчиков стоял на месте", "Павел делал ролики сам, но они не набирали больше 7000 просмотров"],
  result: ["+30 000 новых подписчиков в Instagram*", "Консультация подорожала на 15 000 ₽", "На аккаунт подписался Арсен Маркарян"],
  from: "20 000 ₽",
  to: "35 000 ₽",
  review: { vk: VK + "27", poster: P + "butuzov-feedback.webp", title: "Видеоотзыв Павла Бутузова" },
  videos: [
    // Ролик 456239026 удалён из VK: показываем кадр без кнопки. Вернуть видео: добавить сюда vk или file
    { poster: P + "butuzov-examplework1.webp", title: "Reels Павла Бутузова, 899 тысяч просмотров" },
    { vk: VK + "28", poster: P + "butuzov-examplework2.webp", title: "Reels Павла Бутузова, 587 тысяч просмотров" },
  ],
};

/* ---------- Дополнительные результаты ---------- */

const daryaVoice: Voice = {
  file: "/audio/darya-chernyak-review.mp3",
  seconds: 73,
  peaks: [27, 70, 70, 51, 66, 55, 89, 61, 79, 67, 48, 78, 72, 61, 79, 100, 70, 57, 51, 95, 74, 38, 40, 30, 60, 80, 56, 57, 53, 48, 79, 50, 25, 47, 63, 35, 85, 44, 90, 37, 55, 41, 43, 63, 32, 39, 38, 42, 69, 30, 39, 65, 46, 24, 73, 19],
};
const verdiktVoice: Voice = {
  file: "/audio/verdikt-review.mp3",
  seconds: 9,
  peaks: [8, 8, 38, 8, 14, 40, 17, 22, 35, 26, 35, 18, 8, 8, 12, 8, 21, 32, 15, 8, 8, 8, 8, 8, 15, 9, 8, 8, 74, 79, 29, 65, 100, 55, 78, 60, 11, 45, 28, 35, 29, 8, 8, 8, 11, 19, 43, 16, 37, 52, 10, 31, 8, 8, 8, 8],
};

/** Первые четыре видны на главной сразу, остальные открываются кнопкой «Показать все проекты». */
export const projects: Project[] = [
  {
    id: "realty",
    name: "Недвижимость в Москве",
    role: "Агент по недвижимости, YouTube Shorts",
    kind: "Ролик под ключ",
    metric: "8 сделок",
    caption: "закрыл агент с одного ролика",
    points: ["Ролик набрал 308 тысяч просмотров, клиенты пришли именно с него", "Агент получил комиссию, ролик окупился в разы", "Сложная ниша, но контент окупился"],
    shot: { src: "/images/cases/result-realty.webp", alt: "Ролик «Вклад или квартира»: 308 тысяч просмотров", ratio: "323/588" },
    links: [{ label: "Смотреть ролик", href: "https://www.youtube.com/shorts/sjGWMdlArl4" }],
  },
  {
    id: "eidelman",
    name: "Тамара Эйдельман",
    role: "Историк, заслуженный учитель РФ",
    kind: "Монтаж Shorts",
    metric: "3,7 млн+",
    caption: "просмотров на виральных Shorts",
    points: ["Первый монтажёр Shorts на канале, работаю больше 4 лет", "С нуля создал стиль роликов", "Сам отбираю самые сильные моменты для Shorts", "Закрыл более 1000 заказов"],
    photo: "/images/people/eidelman-new.jpg",
    stat: { src: "/images/cases/eidelman-case.webp", alt: "YouTube-канал Тамары Эйдельман: 1,82 млн подписчиков" },
    shot: { src: "/images/previewsforvideo/example3.webp", alt: "Shorts Тамары Эйдельман о хрущёвках: 3,1 млн просмотров", ratio: "378/708" },
    links: [{ label: "YouTube-канал", href: "https://www.youtube.com/@TamaraEidelmanHistory" }],
  },
  {
    id: "pluzhnikova",
    name: "Дарья Плужникова",
    role: "Участница шоу ТНТ «Титаны», 3M+ подписчиков",
    kind: "Продюсирование роликов и монтаж",
    metric: "20 млн+",
    caption: "просмотров на вирусных роликах",
    points: ["Продюсировал и монтировал совместные ролики", "Режиссировал монтаж Reels с шоу «Погоня» и «Титаны» на ТНТ", "Создал оформление профиля"],
    photo: "/images/people/pluzhnikova.jpg",
    stat: { src: "/images/cases/pluzhnikova-cases.webp", alt: "Instagram Дарьи Плужниковой: 3,6 млн подписчиков" },
    shot: { src: "/images/previewsforvideo/example9.webp", alt: "Ролик Дарьи Плужниковой «Боюсь перекачаться»", ratio: "720/1245" },
    links: [{ label: "Instagram*", href: "https://www.instagram.com/dariapluzh/" }],
  },
  {
    id: "panchin",
    name: "Александр Панчин",
    role: "Биолог, популяризатор науки",
    kind: "Shorts и выпуски для YouTube",
    metric: "40+ минут",
    caption: "длятся полные выпуски, которые я монтировал для его YouTube-канала",
    points: ["Полный цикл создания Shorts, стиль придумал с нуля", "Самые первые Reels Александра тоже делал я"],
    photo: "/images/people/panchin-new.jpg",
    stat: { src: "/images/cases/panchin-case.webp", alt: "YouTube-канал Александра Панчина: 520 тысяч подписчиков" },
    extra: { src: "/images/cases/panchin-call.webp", alt: "Созвон Юрия Баринова с Александром Панчиным и Егором Максимовым", caption: "Созвон с Егором Максимовым (455 тысяч подписчиков) и Александром Панчиным (520+ тысяч)" },
    shot: { src: "/images/cases/panchin-vypusk-2.webp", alt: "Обложка выпуска Александра Панчина", ratio: "640/360" },
    links: [
      { label: "Выпуск 1", href: "https://www.youtube.com/watch?v=guDOIIA7-Sc&t=4s" },
      { label: "Выпуск 2", href: "https://www.youtube.com/watch?v=P-J2ibUhSkI&t=53s" },
      { label: "YouTube-канал", href: "https://www.youtube.com/@Scinquisitor" },
    ],
  },
  {
    id: "chernyak",
    name: "Дарья Черняк",
    role: "Фитнес-тренер",
    kind: "Монтаж и консультации",
    metric: "2+ года",
    caption: "работаем вместе, топовые ролики набирают 1–2 млн просмотров",
    points: ["Динамичный монтаж с мемами из сырых исходников", "Выросли удержание и просмотры", "Консультировал по ведению Reels", "Улучшили оформление профиля"],
    photo: "/images/cases/daria-chernyak-instagram.webp",
    quote: "Раньше я монтировала всё сама и долго не могла доверить монтаж другому человеку. С Юрой всё оказалось очень спокойно и комфортно: быстрые правки, понимание подачи, нормальная коммуникация и ощущение, что человек реально вовлечён в результат.",
    voice: daryaVoice,
    videos: [
      { vk: VK + "30", poster: P + "dashaexamplework1.webp", title: "Reels Дарьи Черняк, 496 тысяч просмотров" },
      { vk: VK + "35", poster: P + "dashaexamplework4.webp", title: "Reels Дарьи Черняк, 348 тысяч просмотров" },
      { vk: VK + "31", poster: P + "dashaexamplework2.webp", title: "Reels Дарьи Черняк, 1 млн просмотров" },
      { vk: VK + "32", poster: P + "dashaexamplework3.webp", title: "Reels Дарьи Черняк, 492 тысячи просмотров" },
    ],
  },
  {
    id: "plieva",
    name: "Марита Плиева и Дарья Плужникова",
    role: "Совместный ролик",
    kind: "Продюсирование и монтаж",
    metric: "24,8 млн",
    caption: "просмотров набрал один ролик",
    points: ["Продюсировал и монтировал ролик двух блогеров"],
    stat: { src: "/images/cases/marita-case.webp", alt: "Instagram Мариты Плиевой: 6,5 млн подписчиков" },
    shot: { src: "/images/cases/result-plieva1.webp", alt: "Совместный ролик с Маритой Плиевой: 24,8 млн просмотров", ratio: "691/1024" },
    links: [{ label: "Марита Плиева в Instagram*", href: "https://www.instagram.com/marita_plieva/" }],
  },
  {
    id: "skidon",
    name: "Канал Скидона",
    role: "Ниша вейпинга",
    kind: "Монтаж под ключ",
    metric: "17 млн",
    caption: "просмотров на одном ролике в узкой нише",
    points: ["Высокое удержание и динамика"],
    shot: { src: "/images/cases/result-vape.webp", alt: "Ролик Скидона: 17 млн просмотров", ratio: "452/842" },
    links: [{ label: "YouTube Shorts", href: "https://www.youtube.com/shorts/HsYr9OTBxHU" }],
  },
  {
    id: "anthony",
    name: "Энтони Американец",
    role: "YouTube-блогер",
    kind: "Монтаж Shorts",
    metric: "14 млн",
    caption: "просмотров одного ролика: 6,9 млн на YouTube и 7,1 млн в TikTok",
    points: ["Главный монтажёр Shorts на его канале", "Этот же ролик хорошо продаёт"],
    photo: "/images/people/anthony.webp",
    stat: { src: "/images/cases/anthony-subs.webp", alt: "Канал Энтони Американца: 840 тысяч подписчиков" },
    shot: { src: "/images/cases/result-anthony.webp", alt: "Shorts Энтони Американца: 6,9 млн просмотров на YouTube", ratio: "449/868" },
    links: [{ label: "YouTube-канал", href: "https://www.youtube.com/@AnthonyAmerican" }],
  },
  {
    id: "oboronashop",
    name: "ОборонаШоп",
    role: "Оружейный магазин",
    kind: "Shorts под ключ",
    metric: "7,1 млн",
    caption: "просмотров на одном ролике, остальные от 2,2 млн",
    points: ["Запрос: монтаж под ключ с высоким удержанием и динамикой", "Товар стоит в среднем около 25 000 ₽, ролики окупились магазину"],
    shot: { src: "/images/cases/oboronashop.webp", alt: "Shorts магазина ОборонаШоп: 7,3 млн просмотров", ratio: "321/593" },
    links: [
      { label: "YouTube-канал", href: "https://www.youtube.com/@oboronashopru" },
      { label: "Ролик на 7,1 млн", href: "https://t.me/yurareels/245" },
    ],
  },
  {
    id: "slon",
    name: "Проект «СЛОН»",
    role: "Научпоп-проект",
    kind: "Монтаж",
    metric: "584 тысячи",
    caption: "просмотров у ролика «Секреты золота»",
    points: ["Основной монтажёр, задал стиль монтажа всего проекта", "Стабильно высокие просмотры", "Выступали Андрей Курпатов, Алексей Савватеев, Александр Семихатов, Вячеслав Дубынин"],
    photo: "/images/people/kurpatov-card.webp",
    shot: { src: "/images/cases/result-slon.webp", alt: "Ролик «Секреты золота»: 584 тысячи просмотров", ratio: "305/522" },
    links: [
      { label: "Курпатов", href: "https://vkvideo.ru/video-220903431_456239108?t=8m26s" },
      { label: "Савватеев", href: "https://vkvideo.ru/video-220903431_456239286" },
      { label: "Семихатов", href: "https://vkvideo.ru/video-220903431_456239060" },
      { label: "Дубынин", href: "https://vkvideo.ru/@s_l_o_n_37/all/popular" },
      { label: "Проект во ВКонтакте", href: "https://vk.com/s_l_o_n_37" },
    ],
  },
  {
    id: "britva",
    name: "Витус Бритва",
    role: "Стример",
    kind: "Монтаж и Reels-продюсирование",
    metric: "Один стиль",
    caption: "для всех соцсетей, подогнанный под каждую платформу",
    points: ["Создал стиль монтажа с адаптацией под все площадки", "Стабильно высокие просмотры", "Срежиссировал ролик с Пашей Техником"],
    photo: "/images/people/britva.webp",
    shot: { src: "/images/cases/result-vitus.webp", alt: "Ролик Витуса Бритвы, режиссёр монтажа Юрий Баринов", ratio: "460/845" },
    links: [{ label: "Instagram*", href: "https://www.instagram.com/vituskik/" }],
  },
];

/* ---------- Примеры работ ---------- */

export const works: Video[] = [
  { vk: VK + "38", poster: P + "example9.webp", title: "Боюсь перекачаться", ratio: "1/1" },
  { vk: "-225790566_456239190", poster: P + "example13.webp", title: "Чувствую тупым себя на английском" },
  { vk: "-220903431_456239159", poster: P + "example1.webp", title: "Как прочитать ваши желания по глазам" },
  { vk: VK + "50", poster: P + "example2.webp", title: "Последние часы Гитлера" },
  { vk: VK + "34", poster: P + "example3.webp", title: "Как хрущёвки изменили жизнь" },
  { vk: VK + "42", poster: P + "example4.webp", title: "Кровавое SPA" },
  { vk: VK + "47", poster: P + "example5.webp", title: "Откуда берётся гомофобия" },
  { vk: VK + "45", poster: P + "example6.webp", title: "Ролик о вейпах" },
  { vk: VK + "48", poster: P + "example7.webp", title: "Хватит скрывать археи" },
  { vk: VK + "37", poster: P + "example8.webp", title: "Эксперимент с веществами" },
  { vk: VK + "39", poster: P + "example10.webp", title: "Самый необычный дом в мире" },
  { vk: VK + "49", poster: P + "example11.webp", title: "Ролик для канала Скидона" },
  { yt: "guDOIIA7-Sc", poster: P + "example12.webp", title: "Микродозинг работает или нет? Выпуск для YouTube", ratio: "16/9" },
];

/* ---------- Отзывы ---------- */

export type Review =
  | { type: "video"; name: string; role: string; quote?: string; video: Video }
  | { type: "voice"; name: string; role: string; quote: string; voice: Voice }
  | { type: "shot"; name: string; role: string; quote?: string; src: string; ratio: string };

/** Порядок: сначала результаты и деньги, потом комфорт и качество. Отзывы с крепкими словами в конце. */
export const reviews: Review[] = [
  { type: "video", name: "Игорь Воронцов", role: "Эксперт по здоровью", quote: "Если хотите реально офигенного рилсмейкера себе, Юра это тот, кто вам нужен.", video: vorontsov.review! },
  { type: "video", name: "Павел Бутузов", role: "Психотерапевт", video: butuzov.review! },
  { type: "shot", name: "Кеша", role: "Фитнес", quote: "твои рилсы приносят бабки", src: "/images/reviews/review3.webp", ratio: "900/993" },
  { type: "voice", name: "Дарья Черняк", role: "Фитнес-тренер", quote: "Работаем уже много месяцев, и это один из самых комфортных опытов работы.", voice: daryaVoice },
  { type: "shot", name: "Василий", role: "Философия, религия", src: "/images/reviews/review7.webp", ratio: "720/1280" },
  { type: "voice", name: "Максим Вердикт", role: "Эксперт по отношениям", quote: "закрыл все вопросы по стратегии благодаря тебе", voice: verdiktVoice },
  { type: "shot", name: "Карина", role: "Маникюр", quote: "у меня даже клиенты сейчас смотрят в соцсетях, видят мои видео, говорят, вот это классно", src: "/images/reviews/review5.webp", ratio: "900/950" },
  { type: "shot", name: "Тамара Эйдельман", role: "Историк", quote: "Спасибо большое, Юрий! За качественную работу! :-)", src: "/images/cases/eidelman.webp", ratio: "985/400" },
  { type: "shot", name: "Дарья Плужникова", role: "Участница шоу «Титаны»", src: "/images/reviews/review2.webp", ratio: "900/1050" },
  { type: "shot", name: "Съёмка рилсов", role: "Совместный съёмочный день", src: "/images/cases/review-extra-1.webp", ratio: "768/1238" },
  { type: "shot", name: "Созвон с Игорем Воронцовым", role: "Рабочий созвон", src: "/images/cases/review-extra-2.webp", ratio: "468/646" },
  { type: "shot", name: "Денис Дегтярёв", role: "Учитель английского", src: "/images/reviews/review1.webp", ratio: "396/639" },
  { type: "shot", name: "Макс", role: "Психология", src: "/images/reviews/review6.webp", ratio: "900/1118" },
  { type: "shot", name: "Дарья Черняк", role: "Фитнес-тренер", src: "/images/cases/chernyak.webp", ratio: "1124/1192" },
];

/* ---------- Услуги ---------- */

export type Service = { id: string; title: string; short: string; items: string[]; cta: string; draft: string; page?: string; goal: string };

export const services: Service[] = [
  {
    id: "producing",
    title: "Продюсирование",
    short: "Беру контент на себя целиком: от стратегии и сценариев до монтажа, оформления и аналитики. Подходит, если нужен системный рост личного бренда.",
    items: [
      "Распаковка личности: нахожу сильные стороны для подачи",
      "Идеи и сценарии под алгоритмы соцсетей",
      "Съёмка с поддержкой: помогаю уверенно держаться в кадре",
      "Динамичный монтаж и упаковка",
      "Оформление профиля",
      "Аналитика и увеличение охватов",
      "Ведение соцсетей",
      "Продюсерская поддержка на протяжении всей работы",
    ],
    cta: "Обсудить продвижение",
    draft: drafts.promo,
    page: "/prodyusirovanie/",
    goal: "producing",
  },
  {
    id: "strategy",
    title: "Контент-стратегия",
    short: "Разбираю проект, нишу и конкурентов и собираю план: что снимать, в каких форматах и на каких площадках. С неё часто начинается совместная работа.",
    items: ["Анализ текущего проекта, ниши, российских и зарубежных конкурентов", "Форматы, темы и позиционирование", "Контент-план на ближайшие месяцы", "Рекомендации по площадкам", "30+ примеров сценариев для Reels"],
    cta: "Обсудить контент-стратегию",
    draft: drafts.strategy,
    page: "/kontent-strategiya/",
    goal: "strategy",
  },
  {
    id: "scripts",
    title: "Сценарии и монтаж под ключ",
    short: "Придумываю идеи, пишу сценарии и монтирую. С вас только съёмка, а иногда и без неё.",
    items: ["Reels, Shorts и длинные видео для YouTube", "Сценарии под конкретные ролики, можно без стратегии", "Монтаж с удержанием внимания", "Обложки и превью"],
    cta: "Обсудить проект",
    draft: drafts.editing,
    page: "/scenarii-i-montazh/",
    goal: "scripts",
  },
  {
    id: "editing",
    title: "Видеомонтаж",
    short: "Монтирую из ваших исходников: короткие ролики, выпуски для YouTube, рекламу, сниппеты и клипы.",
    items: ["Динамика, титры, графика, моушн-дизайн", "Единый стиль роликов под вашу подачу", "Адаптация под каждую площадку"],
    cta: "Узнать стоимость",
    draft: drafts.price,
    page: "/scenarii-i-montazh/",
    goal: "editing",
  },
  {
    id: "smm",
    title: "SMM-сопровождение",
    short: "Веду и оформляю соцсети. Обычно подключается к продюсированию или монтажу.",
    items: ["Публикации и ведение аккаунтов", "Оформление профилей", "Прогревы и контентные воронки"],
    cta: "Обсудить проект",
    draft: drafts.smm,
    goal: "smm",
  },
];

export const extraServices =
  "При необходимости подключаю специалистов из своей команды. Можем дополнительно разработать сайт, оформить социальные сети, создать Telegram-бота, подготовить дизайн и настроить воронки.";

/* ---------- Процесс ---------- */

export const process = {
  title: "Как строится работа",
  lead: "Я не работаю как студия, где потоком ведут по 50 проектов. Мне нравится погружаться в эксперта и его подачу и строить контент из этого. Поэтому проектов у меня немного.",
  steps: [
    { title: "Бриф", desc: "Разбираем цель, аудиторию, конкурентов и точку А." },
    { title: "Стратегия и сценарии", desc: "Контент-план, концепции, рубрики и сценарии под площадку." },
    { title: "Производство", desc: "Съёмка, монтаж, графика, упаковка под Reels, Shorts и YouTube." },
    { title: "Рост", desc: "Аналитика, гипотезы, доработка форматов и масштабирование." },
  ],
};

/* ---------- Вопросы ---------- */

export type QA = { q: string; a: string };

export const faq: QA[] = [
  { q: "С чего начинается работа?", a: "С вашего сообщения в Telegram, ВКонтакте или на почту. Я помогу разобрать цель, нишу, аудиторию и конкурентов, а затем предложу формат работы." },
  { q: "Как рассчитывается стоимость?", a: "Индивидуально. Она зависит от формата, количества и длины роликов, от того, нужны ли сценарии, съёмка и ведение соцсетей. Расскажите о задаче, и я назову стоимость под неё." },
  { q: "У меня небольшой блог. Возьмётесь?", a: "Да. Беру проекты и с полного нуля, и с готовой аудиторией. Игорь Воронцов начинал примерно с 15 тысяч подписчиков." },
  { q: "Можно заказать только монтаж?", a: "Да. Вы присылаете исходники, я монтирую: Reels, Shorts, длинные видео для YouTube, рекламные ролики. Обложки и превью тоже могу сделать. Полное продюсирование нужно, когда важен системный рост." },
  { q: "Можно заказать только контент-стратегию?", a: "Да, с неё часто и начинают. Дальше по стратегии можно работать самостоятельно или подключить меня к сценариям и монтажу." },
  { q: "Нужно ли самому придумывать идеи и сценарии?", a: "Нет. Идеи, темы и сценарии готовлю я, под ваш стиль и подачу. Если у вас есть свои мысли, встроим их в план." },
  { q: "Нужно ли мне самому сниматься?", a: "Если вы эксперт или блогер, то обычно да, в кадре будете вы. Я помогу чувствовать себя увереннее и говорить естественно, заранее подготовлю сценарий и подскажу, как держаться. Если сниматься не хочется, ролик можно сделать на озвучке: её можно сгенерировать, а я подберу кадры." },
  { q: "Можно работать удалённо?", a: "Да. Созваниваемся, сценарии и материалы передаём онлайн. На съёмках тоже могу участвовать." },
  { q: "С какими площадками вы работаете?", a: "Instagram* Reels, YouTube (Shorts и длинные видео), TikTok, VK Клипы и Telegram. Для проектов под ключ также оформляю профили и веду соцсети." },
  { q: "Работаете ли вы с компаниями и брендами?", a: "Да. Делал рекламные ролики для Яндекс Практикума, HONOR и Леруа Мерлен, работал с телеканалами ТНТ4, НТВ, Россия 24 и РБК, а также с музыкантами, экспертами и блогерами." },
  { q: "Работаете ли вы в разных нишах?", a: "Да. Делал контент для недвижимости, фитнеса, психологии, науки, музыки и интернет-магазинов. Если ниша новая, начинаем с разбора аудитории и конкурентов." },
  { q: "Как понять, что контент работает?", a: "Смотрим на удержание, охваты, прирост подписчиков и заявки. На старте фиксируем точку А, чтобы было с чем сравнивать, и усиливаем форматы, которые сработали." },
];

/* ---------- Финальный блок ---------- */

export const finalCta = {
  title: "Нужен человек, который выстроит вашу медийность",
  sub: "Напишите, чем занимаетесь и чего хотите от контента. Разберём нишу, цель и формат работы.",
};

export const metaNote = "* Instagram принадлежит компании Meta, её деятельность признана экстремистской и запрещена в РФ.";
