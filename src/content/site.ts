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
  /** Просмотры крупной плашкой на кадре */
  views?: string;
  /** Пропорции кадра: по умолчанию 9/16. */
  ratio?: "9/16" | "1/1" | "16/9";
};

export type Voice = { file: string; seconds: number; peaks: number[] };

export type MainCase = {
  id: string;
  name: string;
  role: string;
  /** Лицо человека рядом с именем */
  photo?: string;
  task?: string;
  /** Короткий рассказ, как работали */
  story?: string[];
  before?: string[];
  done?: string[];
  result?: string[];
  /** Крупные цифры результата */
  tiles?: { value: string; label: string }[];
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
  shot?: { src: string; alt: string; ratio: string };
  stat?: { src: string; alt: string };
  stat2?: { src: string; alt: string };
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
  channel: "https://t.me/yurareels",
  /** Только для разметки поисковиков (sameAs). На страницах сайта ссылки на Kwork нет. */
  kwork: "https://kwork.ru/user/yurabarinov",
};

/** Черновики сообщений: подставляются в поле ввода Telegram, отправляет их сам человек. */
export const drafts = {
  project: "Юра, здравствуйте! Хочу обсудить проект.\nНиша: \nЧто нужно: \nСсылка на профиль: ",
  promo:
    "Юра, здравствуйте! Хочу обсудить продвижение блога.\nНиша: \nСсылка на профиль: \nЧто хочу получить: ",
  price:
    "Юра, здравствуйте! Хочу узнать стоимость.\nЧто нужно: \nСколько роликов: \nСсылка на профиль: ",
  strategy:
    "Юра, здравствуйте! Хочу обсудить контент-стратегию.\nНиша: \nСсылка на профиль: \nЧто сейчас не устраивает: ",
  editing:
    "Юра, здравствуйте! Нужны сценарии и монтаж.\nФормат (Reels, Shorts, YouTube): \nСколько роликов: \nЕсть ли исходники: ",
  smm: "Юра, здравствуйте! Нужно ведение соцсетей.\nПлощадки: \nСсылка на профиль: ",
};

/* ---------- Главная: первый экран ---------- */

export const hero = {
  name: "Юрий Баринов",
  role: "контент-продюсер и режиссёр монтажа",
  title: ["Помогаю экспертам", "и компаниям расти", "через Reels и Shorts"],
  sub: "Беру на себя идеи, сценарии, монтаж и соцсети. Вы занимаетесь своим делом, а контент приводит аудиторию и заявки.",
  /** split: оранжевая черта перед цифрой. Просмотры и общее число отзывов: оценка Юры за все годы, на Kwork 1866 отзывов на 23.12.2026 */
  facts: [
    { value: "5+ лет", label: "в контенте" },
    { value: "1,2 млрд", label: "просмотров суммарно" },
    { value: "1800+", label: "отзывов на Kwork" },
    { value: "5000+", label: "отзывов всего", split: true },
  ] as { value: string; label: string; split?: boolean }[],
};

/* ---------- С кем я работал ---------- */

export type Person = {
  name: string;
  role: string;
  did?: string;
  photo?: string;
  pos?: string;
  href?: string;
  subs?: string;
  profile?: { src: string; alt: string };
};
const prof = (file: string, alt: string) => ({ src: `/images/profiles/${file}.webp`, alt });

/** profile: настоящий скриншот шапки профиля. did: что делал или чего добились вместе. Первые трое крупнее. */
export const clients: Person[] = [
  {
    name: "Игорь Воронцов",
    role: "Эксперт по здоровью",
    subs: "742 тыс. подписчиков",
    profile: prof("vorontsov", "Instagram Игоря Воронцова: 742 тысячи подписчиков"),
    did: "Вырос с 15 до 730 тысяч за год",
    photo: "/images/people/vorontsov-color.webp",
    pos: "50% 20%",
    href: "#vorontsov",
  },
  {
    name: "Павел Воля",
    role: "Комик, телеведущий",
    subs: "14,5 млн подписчиков",
    profile: prof("volya", "Instagram Павла Воли: 14,5 миллиона подписчиков"),
    did: "Совместные коллаборации",
    photo: "/images/people/volya.webp",
    pos: "60% 0%",
    href: "https://www.instagram.com/pavelvolyaofficial/",
  },
  {
    name: "Виталий Гогунский",
    role: "Актёр, Кузя из «Универа»",
    subs: "6,5 млн просмотров",
    did: "Набрали наши ролики",
    photo: "/images/people/gogunsky-card.webp",
    pos: "60% 20%",
    href: "#gogunsky",
  },
  {
    name: "Настасья Самбурская",
    role: "Актриса, певица",
    subs: "11,4 млн подписчиков",
    profile: prof("samburskaya", "Instagram Настасьи Самбурской: 11,4 миллиона подписчиков"),
    photo: "/images/people/samburskaya.webp",
    pos: "50% 30%",
    href: "https://www.instagram.com/samburskaya/",
  },
  {
    name: "Дарья Плужникова",
    role: "Участница шоу «Титаны»",
    subs: "3,6 млн подписчиков",
    profile: prof("pluzhnikova", "Instagram Дарьи Плужниковой: 3,6 миллиона подписчиков"),
    did: "Ролики на 20+ млн просмотров",
    photo: "/images/people/pluzhnikova.jpg",
    pos: "50% 10%",
    href: "#pluzhnikova",
  },
  {
    name: "Тамара Эйдельман**",
    role: "Историк",
    subs: "1,83 млн подписчиков",
    profile: prof("eidelman", "YouTube Тамары Эйдельман: 1,83 миллиона подписчиков"),
    did: "Shorts на 3,7+ млн просмотров",
    photo: "/images/people/eidelman.webp",
    pos: "50% 20%",
    href: "#eidelman",
  },
  {
    name: "Максим Вердикт",
    role: "Эксперт по отношениям",
    subs: "1,2 млн подписчиков",
    profile: prof("verdict", "YouTube Максима Вердикта: 1,2 миллиона подписчиков"),
    did: "Консультации по стратегии",
    photo: "/images/people/verdict-portrait.webp",
    pos: "50% 10%",
    href: "https://www.youtube.com/@МаксимВердикт",
  },
  {
    name: "Андрей Курпатов",
    role: "Психотерапевт, научпоп-проект «СЛОН»",
    subs: "1,16 млн подписчиков",
    profile: prof("kurpatov", "YouTube Андрея Курпатова: 1,16 миллиона подписчиков"),
    did: "Монтаж и стиль всего проекта",
    photo: "/images/people/kurpatov-card.webp",
    pos: "50% 0%",
    href: "#slon",
  },
  {
    name: "Энтони Американец",
    role: "YouTube-блогер",
    subs: "838 тыс. подписчиков",
    profile: prof("anthony", "YouTube Энтони Американца: 838 тысяч подписчиков"),
    did: "Ролик на 14 млн просмотров",
    photo: "/images/people/anthony.webp",
    pos: "46% 20%",
    href: "#anthony",
  },
  {
    name: "Александр Панчин",
    role: "Биолог, популяризатор науки",
    subs: "506 тыс. подписчиков",
    profile: prof("panchin", "YouTube Александра Панчина: 506 тысяч подписчиков"),
    did: "Shorts и длинные выпуски",
    photo: "/images/people/panchin-new.jpg",
    pos: "50% 10%",
    href: "#panchin",
  },
  {
    name: "Витус Бритва",
    role: "Стример, друг Меллстроя",
    subs: "117 тыс. подписчиков",
    profile: prof("britva", "Instagram Витуса Бритвы: 117 тысяч подписчиков"),
    did: "Монтаж для всех соцсетей",
    photo: "/images/people/britva.webp",
    pos: "50% 15%",
    href: "#britva",
  },
];

const L = "/images/logos/";
export const brands: {
  title: string;
  items: { name: string; logo?: string; wordmark?: boolean; full?: boolean }[];
  note: string;
} = {
  title: "Бренды и телеканалы",
  /** full: логотип уже содержит название. wordmark: название и есть логотип. */
  items: [
    { name: "HONOR", wordmark: true },
    { name: "Яндекс Практикум", logo: L + "yandex-practicum.png" },
    { name: "Леруа Мерлен", logo: L + "leroy-merlin-light.svg", full: true },
    { name: "НТВ", logo: L + "ntv.png" },
    { name: "ТНТ4", logo: L + "tnt4.jpg" },
    { name: "Россия 24", logo: L + "russia24.svg" },
    { name: "РБК", logo: L + "rbc-light.svg", full: true },
  ],
  note: "Для HONOR делал рекламную интеграцию, для Яндекс Практикума промо, для телеканалов рекламные ролики и видеоконтент.",
};

/** Лента людей */
export const alsoWorked: { title: string; people: Person[] } = {
  title: "И со многими другими",
  people: [
    {
      name: "Марита Плиева",
      role: "Блогер",
      photo: "/images/people/plieva-card.webp",
      subs: "6,5 млн подписчиков",
      profile: prof("plieva", "Instagram Мариты Плиевой: 6,5 миллиона подписчиков"),
    },
    {
      name: "Владимир Сурдин",
      role: "Астроном, «Неземной подкаст»",
      photo: "/images/people/surdin.webp",
      subs: "924 тыс. подписчиков",
      profile: prof(
        "surdin",
        "YouTube «Неземной подкаст Владимира Сурдина»: 924 тысячи подписчиков",
      ),
    },
    {
      name: "Ирина Нельсон",
      role: "Солистка группы REFLEX",
      photo: "/images/people/nelson.webp",
      subs: "1,2 млн подписчиков",
      profile: prof("nelson", "Instagram Ирины Нельсон, REFLEX: 1,2 миллиона подписчиков"),
    },
    {
      name: "Егор Максимов",
      role: "Блогер, популярно о науке",
      photo: "/images/people/maximov.webp",
      subs: "459 тыс. подписчиков",
      profile: prof("maximov", "YouTube Егора Максимова: 459 тысяч подписчиков"),
    },
    {
      name: "Алексей Савватеев",
      role: "Математик, «Маткульт-привет!»",
      photo: "/images/people/savvateev.webp",
      subs: "352 тыс. подписчиков",
      profile: prof("savvateev", "YouTube Алексея Савватеева: 352 тысячи подписчиков"),
    },
    {
      name: "Андрей Алексин",
      role: "Певец, автор хитов",
      photo: "/images/people/aleksin.webp",
      subs: "38 тыс. подписчиков",
      profile: prof("aleksin", "YouTube Андрея Алексина: 38,2 тысячи подписчиков"),
    },
    {
      name: "Станислав Дробышевский",
      role: "Антрополог",
      photo: "/images/people/drobyshevsky.webp",
      subs: "269 тыс. подписчиков",
      profile: prof("drobyshevsky", "YouTube Станислава Дробышевского: 269 тысяч подписчиков"),
    },
    {
      name: "Валентина Мишина",
      role: "Бодибилдер из США, 3 раза выступала на «Олимпии»",
      photo: "/images/people/mishina.webp",
      subs: "250 тыс. подписчиков",
      profile: prof("mishina", "Instagram Валентины Мишиной: 250 тысяч подписчиков"),
    },
    {
      name: "Вячеслав Дубынин",
      role: "Нейробиолог, профессор МГУ",
      photo: "/images/people/dubynin.webp",
      subs: "250 тыс. подписчиков",
      profile: prof("dubynin", "YouTube Вячеслава Дубынина: 250 тысяч подписчиков"),
    },
    {
      name: "Гарик Богомазов",
      role: "Певец, бывший солист группы «Отпетые мошенники»",
      photo: "/images/people/bogomazov.webp",
    },
    {
      name: "Алексей Семихатов",
      role: "Физик, ведущий «Вопроса науки»",
      photo: "/images/people/semikhatov.webp",
      subs: "136 тыс. подписчиков",
      profile: prof("semikhatov", "YouTube Алексея Семихатова: 136 тысяч подписчиков"),
    },
    { name: "Ася Казанцева**", role: "Научный журналист", photo: "/images/people/kazantseva.webp" },
  ],
};

/* ---------- Главные кейсы ---------- */

const VK = "1050064932_4562390";
const P = "/images/previewsforvideo/";

export const vorontsov: MainCase = {
  id: "vorontsov",
  name: "Игорь Воронцов",
  role: "Эксперт по здоровью, фитнес-тренер",
  photo: "/images/people/vorontsov-color.webp",
  story: [
    "Игорь два года вёл блог сам и набрал 15 тысяч подписчиков. Он понимал, что ему нужна медийность, но ролики не залетали, а сторис почти никто не смотрел.",
    "С него была экспертность, харизма и готовность к любым тестам. С меня структура, упаковка и монтаж. Пробовали реакции, разборы, разную подачу. Нашли то, что реально работает, и стали это усиливать: больше самого Игоря, больше его фирменных фраз.",
  ],
  before: [
    "15 тысяч подписчиков за два года",
    "Ролики не залетали",
    "Сторис почти не смотрели, с контентом не взаимодействовали",
    "Доход стоял на месте",
  ],
  done: [
    "Выстроил структуру: что делаем, в каком порядке и зачем",
    "Монтировал ролики",
    "Тестировал с Игорем форматы и подачу",
    "Консультировал, как держаться в кадре и как вести Instagram* и YouTube",
    "Делал обложки и всю упаковку",
    "Участвовал в воронках к запускам",
  ],
  result: [
    "730+ тысяч подписчиков в Instagram* за год",
    "Ещё 141 тысяча в TikTok и 50 тысяч на YouTube",
    "Коллабы с 9+ блогерами-миллионниками, ролики в «Топоре» и других крупных пабликах",
    "Свой мерч",
    "На аккаунт подписались Влад Топалов и Дмитрий Белоконь, гендиректор «Белёвской пастилы»",
  ],
  tiles: [
    { value: "900+ тыс.", label: "подписчиков за год на трёх площадках" },
    { value: "12 млн ₽", label: "принёс один запуск: сторис и около пяти Reels" },
    { value: "5,9 млн", label: "просмотров у самого залетевшего ролика" },
    { value: "0 ₽", label: "потратили на рекламу и таргет" },
  ],
  review: { vk: VK + "25", poster: P + "igor-feedback.webp", title: "Видеоотзыв Игоря Воронцова" },
  videos: [
    {
      vk: VK + "21",
      poster: P + "igorexamplework1.webp",
      title: "Reels Игоря Воронцова, 1,2 млн просмотров",
    },
    {
      vk: VK + "24",
      poster: P + "igorexamplework4.webp",
      title: "Reels Игоря Воронцова, 1,5 млн просмотров",
    },
    {
      vk: VK + "23",
      poster: P + "igorexamplework3.webp",
      title: "Reels Игоря Воронцова, 3,6 млн просмотров",
    },
    {
      vk: VK + "22",
      poster: P + "igorexamplework2.webp",
      title: "Reels Игоря Воронцова, 5,9 млн просмотров",
    },
  ],
};

export const gogunsky: MainCase & { shots: { src: string; alt: string }[] } = {
  id: "gogunsky",
  name: "Виталий Гогунский",
  role: "Артист, Кузя из «Универа», музыкант VIGO",
  photo: "/images/people/gogunsky-case.webp",
  story: [
    "Аудитория часто встречала Виталия хейтом, и его мысли просто не доходили. Мы поменяли сценарии, монтаж и подачу, чтобы люди услышали, что он на самом деле хочет сказать.",
    "Параллельно я вёл YouTube и остальные соцсети, готовил ролики к концертам и собирал единый стиль.",
  ],
  before: [
    "Под роликами было много хейтеров",
    "Подписчики уходили из Instagram*, Telegram и других соцсетей",
    "Никто не понимал, как через соцсети продавать билеты на концерты",
    "Не было маркетинговой стратегии, лид-магнитов и посадочной страницы",
    "Не было обложек и единого оформления",
  ],
  result: [
    "Монтаж и сценарии донесли мысли Виталия, и хейт превратился в живое обсуждение",
    "Ролики собрали 6,5 млн просмотров",
    "Пришла новая аудитория, органические охваты выросли в три раза",
    "Появилась контент-стратегия под концерты: ролики прогревают и рекламируют",
    "Все соцсети в одном стиле",
  ],
  done: [
    "Вёл 7 соцсетей",
    "Построил контент-стратегию под концерты",
    "Писал сценарии и продюсировал ролики",
    "Сам монтировал и придумал стиль Reels, Shorts и TikTok",
    "Сделал новое оформление всех аккаунтов",
    "Делал рекламные и прогревающие ролики к концертам",
    "Монтировал моушн-сниппеты для треков",
    "Продвигал VIGO как отдельный музыкальный образ",
    "Вёл YouTube: заголовки под поиск, обложки, упаковка",
    "Коллаборации с ТНТ, Матч ТВ, Азаматом Мусагалиевым, Денисом Дороховым и Марией Кожевниковой",
  ],
  tiles: [
    { value: "6,5 млн", label: "просмотров собрали ролики" },
    { value: "х3", label: "выросли органические охваты" },
    { value: "82%+", label: "удержание на Reels" },
    { value: "7", label: "соцсетей вёл одновременно" },
  ],
  shots: [
    {
      src: "/images/previewsforvideo/gogunsky-1.webp",
      alt: "Reels Виталия Гогунского «Кто как обзывается»: 1,8 млн просмотров",
    },
    {
      src: "/images/previewsforvideo/gogunsky-2.webp",
      alt: "Reels Виталия Гогунского «Подготовка к роли»: 602 тысячи просмотров",
    },
    {
      src: "/images/previewsforvideo/gogunsky-3.webp",
      alt: "Reels Виталия Гогунского «Роль Кузи случайно»: 537 тысяч просмотров",
    },
    {
      src: "/images/previewsforvideo/gogunsky-4.webp",
      alt: "Reels Виталия Гогунского «Вырвали из контекста»: 330 тысяч просмотров",
    },
  ],
};

export const butuzov: MainCase & { from: string; to: string } = {
  id: "butuzov",
  name: "Павел Бутузов",
  role: "Психолог, психотерапевт",
  photo: "/images/people/butuzov.webp",
  story: [
    "В психологии не налепишь мемов и трендовых песенок, чтобы залетало. Визуал должен усиливать мысль и давать человеку подумать. У Паши крутая подача и уверенная речь, поэтому мы пересобрали всё, что вокруг неё.",
    "Лучше всего заходили сцены из известных фильмов. Знакомый герой цепляет быстрее, чем незнакомый человек в кадре или стоковое видео, и за счёт этого удержание сильно выросло.",
  ],
  before: [
    "Консультация стоила 20 000 ₽ за час",
    "По профилю было сложно понять, кто это и с чем к нему идти",
    "Подписчики почти не прибавлялись",
    "Ролики, которые Павел делал сам, набирали не больше 7000 просмотров",
  ],
  done: [
    "Полностью пересобрал подачу роликов",
    "Под каждый ролик делал свой визуальный ряд: эстетичные кадры, анимации, сцены из фильмов",
    "Собрал упаковку профиля целиком: обложки, структуру, стиль",
    "Всё без рекламы и без воронок",
  ],
  result: [
    "+30 000 подписчиков в Instagram* за месяц",
    "Консультация стоит 35 000 ₽ за час",
    "Просмотры выросли, аудитория стала активнее",
    "На аккаунт подписался Арсен Маркарян",
  ],
  from: "20 000 ₽",
  to: "35 000 ₽",
  review: {
    vk: VK + "27",
    poster: P + "butuzov-feedback.webp",
    title: "Видеоотзыв Павла Бутузова",
  },
  videos: [
    {
      vk: VK + "28",
      poster: P + "butuzov-examplework1.webp",
      title: "Reels Павла Бутузова, 899 тысяч просмотров",
    },
    // Ролик 456239026 удалён из VK: показываем кадр без кнопки. Вернуть видео: добавить сюда vk или file
    {
      poster: P + "butuzov-examplework2.webp",
      title: "Reels Павла Бутузова, 587 тысяч просмотров",
    },
  ],
};

const daryaVoice: Voice = {
  file: "/audio/darya-chernyak-review.mp3",
  seconds: 73,
  peaks: [
    27, 70, 70, 51, 66, 55, 89, 61, 79, 67, 48, 78, 72, 61, 79, 100, 70, 57, 51, 95, 74, 38, 40, 30,
    60, 80, 56, 57, 53, 48, 79, 50, 25, 47, 63, 35, 85, 44, 90, 37, 55, 41, 43, 63, 32, 39, 38, 42,
    69, 30, 39, 65, 46, 24, 73, 19,
  ],
};
export const chernyak: MainCase & {
  profile: { src: string; alt: string };
  quote: string;
  voice: Voice;
} = {
  id: "chernyak",
  name: "Дарья Черняк",
  role: "Фитнес-тренер, 180 тысяч подписчиков в Instagram*",
  profile: prof("chernyak", "Instagram Дарьи Черняк: 183 тысячи подписчиков"),
  story: [
    "Даша раньше монтировала всё сама и долго не могла доверить это другому человеку. Теперь мы работаем вместе больше двух лет: она присылает сырые исходники, а я делаю из них динамичные ролики с мемами.",
  ],
  tiles: [
    { value: "1-2 млн", label: "просмотров набирают топовые ролики" },
    { value: "2+ года", label: "работаем вместе" },
  ],
  done: [
    "Монтирую ролики из сырых исходников, динамично и с мемами",
    "Консультировал, как вести Reels",
    "Привели в порядок оформление профиля",
    "Удержание и просмотры выросли",
  ],
  quote:
    "С Юрой всё оказалось очень спокойно и комфортно: быстрые правки, понимание подачи, нормальная коммуникация и ощущение, что человек реально вовлечён в результат.",
  voice: daryaVoice,
  videos: [
    {
      vk: VK + "31",
      poster: P + "dashaexamplework2.webp",
      title: "Reels Дарьи Черняк, 1 млн просмотров",
    },
    {
      vk: VK + "30",
      poster: P + "dashaexamplework1.webp",
      title: "Reels Дарьи Черняк, 496 тысяч просмотров",
    },
    {
      vk: VK + "32",
      poster: P + "dashaexamplework3.webp",
      title: "Reels Дарьи Черняк, 492 тысячи просмотров",
    },
    {
      vk: VK + "35",
      poster: P + "dashaexamplework4.webp",
      title: "Reels Дарьи Черняк, 348 тысяч просмотров",
    },
  ],
};

/* ---------- Дополнительные результаты ---------- */

const verdiktVoice: Voice = {
  file: "/audio/verdikt-review.mp3",
  seconds: 9,
  peaks: [
    8, 8, 38, 8, 14, 40, 17, 22, 35, 26, 35, 18, 8, 8, 12, 8, 21, 32, 15, 8, 8, 8, 8, 8, 15, 9, 8,
    8, 74, 79, 29, 65, 100, 55, 78, 60, 11, 45, 28, 35, 29, 8, 8, 8, 11, 19, 43, 16, 37, 52, 10, 31,
    8, 8, 8, 8,
  ],
};

/** Сильные цифры сверху. Первые шесть видны на главной сразу, остальные открываются кнопкой «Показать все проекты». */
export const projects: Project[] = [
  {
    id: "plieva",
    name: "Марита Плиева и Дарья Плужникова",
    role: "Совместный ролик",
    kind: "Продюсирование и монтаж",
    metric: "24,8 млн",
    caption: "просмотров набрал один ролик",
    points: ["Один ролик двух блогеров, сам продюсировал и монтировал"],
    stat: {
      src: "/images/profiles/plieva.webp",
      alt: "Instagram Мариты Плиевой: 6,5 млн подписчиков",
    },
    stat2: {
      src: "/images/profiles/pluzhnikova.webp",
      alt: "Instagram Дарьи Плужниковой: 3,6 млн подписчиков",
    },
    shot: {
      src: "/images/cases/result-plieva1.webp",
      alt: "Совместный ролик с Маритой Плиевой: 24,8 млн просмотров",
      ratio: "691/1024",
    },
    links: [
      { label: "Марита Плиева в Instagram*", href: "https://www.instagram.com/marita_plieva/" },
    ],
  },
  {
    id: "skidon",
    name: "Канал Скидона",
    role: "Ниша вейпинга",
    kind: "Монтаж под ключ",
    metric: "17 млн",
    caption: "просмотров на одном ролике в узкой нише",
    points: ["Узкая ниша, но динамика и удержание вытянули ролик в миллионы"],
    shot: {
      src: "/images/cases/result-vape.webp",
      alt: "Ролик Скидона: 17 млн просмотров",
      ratio: "452/842",
    },
    links: [{ label: "YouTube Shorts", href: "https://www.youtube.com/shorts/HsYr9OTBxHU" }],
  },
  {
    id: "anthony",
    name: "Энтони Американец",
    role: "YouTube-блогер",
    kind: "Монтаж Shorts",
    metric: "14 млн",
    caption: "просмотров одного ролика: 6,9 млн на YouTube и 7,1 млн в TikTok",
    points: ["Главный монтажёр Shorts на его канале", "Этот же ролик ещё и хорошо продаёт"],
    stat: {
      src: "/images/profiles/anthony.webp",
      alt: "Канал Энтони Американца: 838 тысяч подписчиков",
    },
    shot: {
      src: "/images/cases/result-anthony.webp",
      alt: "Shorts Энтони Американца: 6,9 млн просмотров на YouTube",
      ratio: "449/868",
    },
    links: [{ label: "YouTube-канал", href: "https://www.youtube.com/@AnthonyAmerican" }],
  },
  {
    id: "realty",
    name: "Недвижимость в Москве",
    role: "Агент по недвижимости, YouTube Shorts",
    kind: "Ролик под ключ",
    metric: "8 сделок",
    caption: "закрыл агент с одного ролика",
    points: [
      "308 тысяч просмотров, и клиенты пришли именно с этого ролика",
      "Агент получил комиссию, ролик окупился в разы",
    ],
    shot: {
      src: "/images/cases/result-realty.webp",
      alt: "Ролик «Вклад или квартира»: 308 тысяч просмотров",
      ratio: "323/588",
    },
    links: [{ label: "Смотреть ролик", href: "https://www.youtube.com/shorts/sjGWMdlArl4" }],
  },
  {
    id: "eidelman",
    name: "Тамара Эйдельман**",
    role: "Историк, заслуженный учитель РФ",
    kind: "Монтаж Shorts",
    metric: "3,7 млн+",
    caption: "просмотров на виральных Shorts",
    points: [
      "Первый монтажёр Shorts на канале, работаем больше 4 лет",
      "Стиль роликов придумал с нуля",
      "Сам отбираю самые сильные моменты для Shorts",
      "Больше 1000 выполненных заказов",
    ],
    stat: {
      src: "/images/profiles/eidelman.webp",
      alt: "YouTube-канал Тамары Эйдельман: 1,83 млн подписчиков",
    },
    shot: {
      src: "/images/previewsforvideo/example3.webp",
      alt: "Shorts Тамары Эйдельман о хрущёвках: 3,1 млн просмотров",
      ratio: "378/708",
    },
    links: [{ label: "YouTube-канал", href: "https://www.youtube.com/@TamaraEidelmanHistory" }],
  },
  {
    id: "pluzhnikova",
    name: "Дарья Плужникова",
    role: "Участница шоу ТНТ «Титаны», 3M+ подписчиков",
    kind: "Продюсирование роликов и монтаж",
    metric: "20 млн+",
    caption: "просмотров на вирусных роликах",
    points: [
      "Продюсировал и монтировал ролики с другими блогерами",
      "Делал Reels с шоу «Погоня» и «Титаны» на ТНТ",
      "Оформил профиль",
    ],
    stat: {
      src: "/images/profiles/pluzhnikova.webp",
      alt: "Instagram Дарьи Плужниковой: 3,6 млн подписчиков",
    },
    shot: {
      src: "/images/previewsforvideo/example9.webp",
      alt: "Ролик Дарьи Плужниковой «Боюсь перекачаться»",
      ratio: "720/1245",
    },
  },
  {
    id: "panchin",
    name: "Александр Панчин",
    role: "Биолог, популяризатор науки",
    kind: "Shorts и выпуски для YouTube",
    metric: "40+ минут",
    caption: "длятся выпуски, которые я монтировал для его YouTube",
    points: [
      "Shorts делал от идеи до готового ролика, стиль придумал с нуля",
      "Самые первые Reels Александра тоже мои",
    ],
    stat: {
      src: "/images/profiles/panchin.webp",
      alt: "YouTube-канал Александра Панчина: 506 тысяч подписчиков",
    },
    extra: {
      src: "/images/cases/panchin-call.webp",
      alt: "Созвон Юрия Баринова с Александром Панчиным и Егором Максимовым",
      caption:
        "Созвон с Егором Максимовым (459 тысяч подписчиков) и Александром Панчиным (506 тысяч)",
    },
    shot: {
      src: "/images/cases/panchin-vypusk-2.webp",
      alt: "Обложка выпуска Александра Панчина",
      ratio: "640/360",
    },
    links: [
      { label: "Выпуск 1", href: "https://www.youtube.com/watch?v=guDOIIA7-Sc&t=4s" },
      { label: "Выпуск 2", href: "https://www.youtube.com/watch?v=P-J2ibUhSkI&t=53s" },
      { label: "YouTube-канал", href: "https://www.youtube.com/@Scinquisitor" },
    ],
  },
  {
    id: "oboronashop",
    name: "ОборонаШоп",
    role: "Оружейный магазин",
    kind: "Shorts под ключ",
    metric: "7,1 млн",
    caption: "просмотров на одном ролике, остальные от 2,2 млн",
    points: [
      "Магазину нужен был монтаж под ключ, динамичный и с удержанием",
      "Товар в среднем стоит около 25 000 ₽, ролики окупились",
    ],
    shot: {
      src: "/images/cases/oboronashop.webp",
      alt: "Shorts магазина ОборонаШоп: 7,3 млн просмотров",
      ratio: "321/593",
    },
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
    points: [
      "Основной монтажёр, придумал стиль всего проекта",
      "В кадре Андрей Курпатов, Алексей Савватеев, Алексей Семихатов, Вячеслав Дубынин",
    ],
    shot: {
      src: "/images/cases/result-slon.webp",
      alt: "Ролик «Секреты золота»: 584 тысячи просмотров",
      ratio: "305/522",
    },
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
    role: "Стример, друг Меллстроя",
    kind: "Монтаж и Reels-продюсирование",
    metric: "Один стиль",
    caption: "для всех соцсетей, подогнанный под каждую платформу",
    points: [
      "Придумал стиль и подогнал его под каждую площадку",
      "Срежиссировал ролик с Пашей Техником",
    ],
    shot: {
      src: "/images/cases/result-vitus.webp",
      alt: "Ролик Витуса Бритвы, режиссёр монтажа Юрий Баринов",
      ratio: "460/845",
    },
    links: [{ label: "Instagram*", href: "https://www.instagram.com/vituskik/" }],
  },
];

/* ---------- Примеры работ ---------- */

/** Лента открывается на втором ролике: так по бокам видны соседи и понятно, что её можно листать. */
export const works: Video[] = [
  {
    vk: VK + "34",
    poster: P + "example3.webp",
    title: "Как хрущёвки изменили жизнь",
    views: "3,1 млн",
  },
  { vk: VK + "38", poster: P + "example9.webp", title: "Боюсь перекачаться", ratio: "1/1" },
  {
    vk: VK + "49",
    poster: P + "example11.webp",
    title: "Ролик для канала Скидона",
    views: "16 млн",
  },
  { vk: VK + "45", poster: P + "example6.webp", title: "Ролик о вейпах", views: "4,4 млн" },
  { vk: VK + "50", poster: P + "example2.webp", title: "Последние часы Гитлера", views: "3,1 млн" },
  {
    vk: VK + "47",
    poster: P + "example5.webp",
    title: "Откуда берётся гомофобия",
    views: "2,2 млн",
  },
  {
    vk: "-220903431_456239159",
    poster: P + "example1.webp",
    title: "Как прочитать ваши желания по глазам",
    views: "563 тыс.",
  },
  {
    vk: "-225790566_456239190",
    poster: P + "example13.webp",
    title: "Чувствую тупым себя на английском",
  },
  { vk: VK + "42", poster: P + "example4.webp", title: "Кровавое SPA", views: "2 млн" },
  { vk: VK + "48", poster: P + "example7.webp", title: "Хватит скрывать археи", views: "1,3 млн" },
  {
    vk: VK + "37",
    poster: P + "example8.webp",
    title: "Эксперимент с веществами",
    views: "982 тыс.",
  },
  { vk: VK + "39", poster: P + "example10.webp", title: "Самый необычный дом в мире" },
  {
    yt: "guDOIIA7-Sc",
    poster: P + "example12.webp",
    title: "Микродозинг работает или нет? Выпуск для YouTube",
    ratio: "16/9",
  },
];

/* ---------- Отзывы ---------- */

export type Review =
  | { type: "video"; name: string; role: string; quote?: string; note?: string; video: Video }
  | { type: "voice"; name: string; role: string; quote: string; voice: Voice }
  | { type: "shot"; name: string; role: string; quote?: string; src: string; ratio: string };

/** Порядок: сначала результаты и деньги, потом комфорт и качество. Отзывы с крепкими словами в конце. */
export const reviews: Review[] = [
  {
    type: "video",
    name: "Игорь Воронцов",
    role: "Эксперт по здоровью",
    quote: "Если хотите реально офигенного рилсмейкера себе, Юра это тот, кто вам нужен.",
    video: vorontsov.review!,
  },
  {
    type: "video",
    name: "Павел Бутузов",
    role: "Психотерапевт",
    note: "Слушал подкаст с Павлом, а там меня упоминают и нахваливают",
    video: butuzov.review!,
  },
  {
    type: "shot",
    name: "Кеша Манс",
    role: "Фитнес-коуч",
    quote: "твои рилсы приносят бабки",
    src: "/images/reviews/review3.webp",
    ratio: "900/993",
  },
  {
    type: "voice",
    name: "Дарья Черняк",
    role: "Фитнес-тренер",
    quote: "Работаем уже много месяцев, и это один из самых комфортных опытов работы.",
    voice: daryaVoice,
  },
  {
    type: "shot",
    name: "Василий",
    role: "Канал о философии и религии. С нуля довели до 100+ тысяч и получили серебряную кнопку YouTube",
    src: "/images/reviews/review7.webp",
    ratio: "720/1280",
  },
  {
    type: "voice",
    name: "Максим Вердикт",
    role: "Эксперт по отношениям",
    quote: "закрыл все вопросы по стратегии благодаря тебе",
    voice: verdiktVoice,
  },
  {
    type: "shot",
    name: "Карина",
    role: "Маникюр",
    quote:
      "у меня даже клиенты сейчас смотрят в соцсетях, видят мои видео, говорят, вот это классно",
    src: "/images/reviews/review5.webp",
    ratio: "900/950",
  },
  {
    type: "shot",
    name: "Тамара Эйдельман**",
    role: "Историк",
    quote: "Спасибо большое, Юрий! За качественную работу! :-)",
    src: "/images/cases/eidelman.webp",
    ratio: "985/400",
  },
  {
    type: "shot",
    name: "Дарья Плужникова",
    role: "Участница шоу «Титаны»",
    src: "/images/reviews/review2.webp",
    ratio: "900/1050",
  },
  {
    type: "shot",
    name: "Денис Дегтярёв",
    role: "Учитель английского",
    src: "/images/reviews/review1.webp",
    ratio: "396/639",
  },
  {
    type: "shot",
    name: "Макс",
    role: "Психология",
    src: "/images/reviews/review6.webp",
    ratio: "900/1118",
  },
  {
    type: "shot",
    name: "Дарья Черняк",
    role: "Фитнес-тренер",
    src: "/images/cases/chernyak.webp",
    ratio: "1124/1192",
  },
];

/** Настоящие скриншоты из открытого профиля на Kwork. Новый отзыв: скриншот в public/images/reviews, размер в image-sizes.json и строка здесь. */
export const kworkReviews: { src: string; alt: string }[] = [
  {
    src: "/images/reviews/kwork-lesene.webp",
    alt: "Отзыв lesene на Kwork: «Отдали предпочтение Юрию и ни на секунду не пожалели. Юрий справился всего за 8 часов! Другие кандидаты даже не были готовы взяться за проект с такими сроками»",
  },
  {
    src: "/images/reviews/kwork-demiah.webp",
    alt: "Отзыв demiah на Kwork: «Отлично выполненная работа, видно что у профи есть вкус»",
  },
  {
    src: "/images/reviews/kwork-nodmal.webp",
    alt: "Отзыв NoDmAl на Kwork: «Обращаюсь к Юре уже не первый раз. Результат превзошёл ожидания! Однозначно рекомендую!»",
  },
  {
    src: "/images/reviews/kwork-fevral.webp",
    alt: "Отзыв fevral_10 на Kwork: «Очень хороший профессионал. Будем всегда сотрудничать с вами»",
  },
];

/* ---------- Услуги ---------- */

export type Service = {
  id: string;
  title: string;
  short: string;
  items: string[];
  cta: string;
  draft: string;
  page?: string;
  goal: string;
};

export const services: Service[] = [
  {
    id: "producing",
    title: "Продюсирование",
    short: "Беру весь контент на себя. От вас нужны знания и время на съёмку, остальное делаю я.",
    items: [
      "Распаковка: разбираемся, чем вы интересны людям и как это показать",
      "Идеи и сценарии, которые вам комфортно говорить своими словами",
      "Совместные съёмки: помогаю с подачей, и сниматься становится в кайф",
      "Динамичный монтаж и упаковка роликов",
      "Оформление профиля: хайлайты, обложки, кружочки",
      "Ведение соцсетей",
      "Аналитика: смотрю, что зашло, и делаю больше такого",
      "Я на связи на протяжении всей работы",
    ],
    cta: "Обсудить продвижение",
    draft: drafts.promo,
    page: "/prodyusirovanie/",
    goal: "producing",
  },
  {
    id: "strategy",
    title: "Контент-стратегия",
    short:
      "Разбираю ваш блог, нишу и конкурентов и собираю план: что снимать, в каком формате и куда выкладывать.",
    items: [
      "Анализ вашего блога и того, что тормозит рост",
      "Конкуренты в России и за рубежом: что у них работает",
      "Темы, форматы и позиционирование",
      "Контент-план на ближайшие месяцы",
      "30+ примеров сценариев для Reels",
    ],
    cta: "Обсудить стратегию",
    draft: drafts.strategy,
    page: "/kontent-strategiya/",
    goal: "strategy",
  },
  {
    id: "scripts",
    title: "Сценарии и монтаж под ключ",
    short:
      "Придумываю идеи, пишу сценарии и монтирую. Вам остаётся снять, а иногда и снимать не нужно.",
    items: [
      "Reels, Shorts и длинные видео для YouTube",
      "Сценарии под конкретные ролики, можно без стратегии",
      "Монтаж, который держит внимание",
      "Обложки и превью",
    ],
    cta: "Обсудить проект",
    draft: drafts.editing,
    page: "/scenarii-i-montazh/",
    goal: "scripts",
  },
  {
    id: "editing",
    title: "Видеомонтаж",
    short:
      "Присылаете исходники, получаете готовые ролики. Reels, выпуски для YouTube, реклама, сниппеты и клипы.",
    items: [
      "Динамика, титры, графика и моушн-дизайн",
      "Один узнаваемый стиль под вашу подачу",
      "Версии под каждую площадку",
    ],
    cta: "Узнать стоимость",
    draft: drafts.price,
    page: "/scenarii-i-montazh/",
    goal: "editing",
  },
  {
    id: "smm",
    title: "SMM-сопровождение",
    short:
      "Веду и оформляю соцсети, общаюсь с вашей аудиторией. Обычно идёт вместе с продюсированием или монтажом.",
    items: [
      "Выкладываю ролики и веду аккаунты",
      "Администрирую профиль: отвечаю на комментарии и превращаю хейтеров в подписчиков",
      "Оформляю профили",
      "Делаю прогревы и контентные воронки",
    ],
    cta: "Обсудить проект",
    draft: drafts.smm,
    goal: "smm",
  },
];

export const extraServices =
  "Если нужно, подключаю людей из своей команды: сделаем сайт, Telegram-бота, дизайн и воронки.";

/* ---------- Процесс ---------- */

export const process = {
  title: "Как строится работа",
  lead: "Я не студия, где ведут по 50 проектов потоком. Мне нравится погружаться в человека и строить контент вокруг него, поэтому проектов беру немного.",
  steps: [
    {
      title: "Созваниваемся",
      desc: "Разбираем ваш запрос, определяем цель, аудиторию и конкурентов. Смотрим, где вы сейчас, это точка А.",
    },
    {
      title: "Собираю контент-стратегию лично под вас",
      desc: "Изучаю ваши соцсети и конкурентов. Решаем, куда идём, это точка Б, и за счёт чего туда попадём.",
    },
    {
      title: "Пишу сценарии",
      desc: "Придумываю темы, рубрики и форматы. Сценарии подгоняю под вашу речь, чтобы не звучало по бумажке.",
    },
    {
      title: "Снимаем вместе",
      desc: "Помогаю с подачей и подсказываю все детали в процессе. Даже если раньше камера вас пугала, сниматься будет в кайф.",
    },
    {
      title: "Делаю монтаж и визуал",
      desc: "Монтирую ролики и собираю единый стиль: обложки, хайлайты, кружочки, оформление профиля.",
    },
    {
      title: "Публикуем",
      desc: "Выкладываю на нужные площадки, адаптирую под каждую и отвечаю на комментарии.",
    },
    {
      title: "Смотрим цифры",
      desc: "Разбираю, что зашло, а что нет. Удачные форматы усиливаем, слабые меняем.",
    },
  ],
};

/** Живые фото с работы. Новое фото: файл в public/images/cases и строка здесь. */
export const backstage: {
  title: string;
  items: { src: string; alt: string; caption: string; ratio: string }[];
} = {
  title: "Работаю вместе с вами",
  items: [
    {
      src: "/images/cases/review-extra-1.webp",
      alt: "Юрий Баринов на совместной съёмке рилсов",
      caption: "Съёмка рилсов",
      ratio: "768/1238",
    },
    {
      src: "/images/cases/review-extra-2.webp",
      alt: "Рабочий созвон Юрия Баринова с Игорем Воронцовым",
      caption: "Созвон с Игорем Воронцовым",
      ratio: "468/646",
    },
    {
      src: "/images/cases/panchin-call-wide.webp",
      alt: "Созвон Юрия Баринова с Александром Панчиным и Егором Максимовым",
      caption: "Созвон с Александром Панчиным и Егором Максимовым",
      ratio: "1276/421",
    },
  ],
};

/* ---------- Вопросы ---------- */

export type QA = { q: string; a: string };

export const faq: QA[] = [
  {
    q: "С чего начать?",
    a: "Напишите мне в Telegram или ВКонтакте. Расскажите, чем занимаетесь и чего хотите от контента. Созвонимся, разберём нишу и цель, и я предложу формат работы.",
  },
  {
    q: "Сколько это стоит?",
    a: "Зависит от задачи: сколько роликов, какой длины, нужны ли сценарии, съёмка и ведение соцсетей. Напишите, что нужно, и я назову стоимость под ваш проект.",
  },
  {
    q: "У меня маленький блог. Возьмётесь?",
    a: "Да. Беру и блоги с нуля, и крупные профили. Бывает, профиль большой, но умирает: роста нет, ролики не залетают, аудитория молчит. Разбираюсь, в чём причина, меняем подачу, и он оживает. Так было у Виталия Гогунского: охваты выросли в три раза.",
  },
  {
    q: "С какими нишами вы работаете?",
    a: "Практически с любыми: принципы везде плюс-минус одинаковые. Канал о ювелирке взял с полного нуля и довёл до миллионов просмотров. С английским языком сделал то же самое.",
  },
  {
    q: "Можно только монтаж?",
    a: "Да. Пришлите исходники, и я соберу мощный Reels, Shorts или длинное видео для YouTube. Обложки тоже сделаю. Контент-стратегию можно взять отдельно. Детали обсудим в Telegram.",
  },
  {
    q: "А если я не хочу сниматься?",
    a: "Ничего страшного, подберу стратегию с учётом этого. Можно, например, делать ролики на озвучке. Сниматься обычно нужно экспертам, которые качают личный бренд. Идеи и сценарии в любом случае на мне.",
  },
  { q: "Можно работать удалённо?", a: "Да, конечно. Работаю и онлайн, и офлайн." },
  {
    q: "С какими площадками вы работаете?",
    a: "Instagram* Reels, YouTube, TikTok, VK Клипы и Telegram.",
  },
  {
    q: "Как поймём, что контент работает?",
    a: "По цифрам. На старте записываем, что у вас сейчас, потом смотрим удержание, охваты, подписчиков и заявки. Если ролик залетел, разбираю почему и делаю ещё. Не залетел, меняем подачу.",
  },
  {
    q: "Вы даёте гарантии?",
    a: "Миллион просмотров к такому-то числу не обещаю. Тут многое решают алгоритмы, тема и сам аккаунт, и продюсер ими не управляет. Гарантирую то, что делаю сам: сценарии, помощь на съёмке, монтаж с высоким удержанием и аналитику. Тестируем и докручиваем, пока не найдём то, что работает именно у вас. У меня было больше 120 таких проектов, и везде, где мы делали контент регулярно, просмотры приходили.",
  },
];

/* ---------- Финальный блок ---------- */

export const finalCta = {
  title: "Жмите ниже, и обсудим ваш проект",
  sub: "Напишите, чем занимаетесь и чего хотите от контента. Разберём нишу и цель, и я скажу, с чего начать.",
};

export const metaNote =
  "* Instagram принадлежит компании Meta, её деятельность признана экстремистской и запрещена в РФ.";

/** Пометка обязательна по закону. Новые имена из реестра Минюста помечайте в тексте двумя звёздочками и добавляйте сюда. */
export const agentNote =
  "** Тамара Эйдельман и Ася Казанцева внесены Минюстом РФ в реестр иностранных агентов.";

/** Авторы фото с открытой лицензией: указывать их требует лицензия. */
export const photoNote = {
  text: "Фото Алексея Савватеева: Erokhin,",
  license: "CC BY-SA 4.0, кадрировано",
  href: "https://commons.wikimedia.org/wiki/File:Alexey_Savvateev_in_Losiny_Ostrov_National_Park_02.jpg",
};
