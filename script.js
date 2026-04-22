const storageKey = "event-program-language";

const content = {
  ru: {
    lang: "ru",
    pageTitle: "Fin Hub AEC программа",
    switcherLabel: "Переключение языка",
    placeLabel: "Место проведения:",
    place: "г. Алматы, Алматинский экономический колледж, ул. Гоголя 124",
    dateLabel: "Дата и время проведения",
    date: "23 апреля 2026 г., 9:30-13:00",
    sessions: [
      {
        time: "9:30-10:00",
        title: "Регистрация участников",
        speakers: [],
      },
      {
        time: "",
        title: "Кофе-брейк",
        speakers: [],
      },
      {
        time: "10:00-10:10",
        title: "Приветственное обращение директора Алматинского экономического колледжа д.т.н., профессора Касымбек Ж.Н.",
        speakers: [],
      },
      {
        time: "10:10-10:20",
        title: "Финансовая грамотность населения, как основа благосостояния граждан Казахстана",
        speakers: ["Гадильбек Аким, Главный эксперт АРРФР РК"],
      },
      {
        time: "10:20-10:35",
        title: "Будущее платежных инструментов, цифровых валют и развитие межбанковских QR-платежей",
        speakers: [
          "Дмитрий Акмаев, PR-директор Национальной платежной корпорации Национального Банка Республики Казахстан",
        ],
      },
      {
        time: "10:35-10:45",
        title: "Цифровая безопасность в финансовой сфере: актуальные риски для клиентов, способы их предотвращения и практический опыт",
        speakers: [
          "Халина Мира Унтушевна, Начальник управления PR Halyk bank,",
          "Жолмагамбетов Ермек Сапаргалиевич, Директор департамента «Вusiness-to-business» продаж и сервиса Halyk bank",
        ],
      },
      {
        time: "10:45-10:55",
        title: "Мошенничество и дропперство",
        speakers: ["Кульпеисова Салтанат, Начальник отдела аналитического обеспечения в Home Credit Bank"],
      },
      {
        time: "10:55-11:15",
        title: "Финансовая кибербезопасность: как сохранить данные и средства в цифровом пространстве",
        speakers: [
          "Анатолий Пудель, Директор по информационной безопасности, Управление технического развития Freedom Holding Corp.",
        ],
      },
      {
        time: "11:15-11:30",
        title: "Безопасное использование банковских услуг: что должен знать каждый клиент",
        speakers: [
          "Ибрагимов Руслан Фархатович, Начальник Управления по рассмотрению и анализу обращений, ЧУ «Офис Банковского омбудсмана»,",
          "Адайбаев Батыр Жарасович- Начальник юридического отдела, ЧУ \"Офис Банковского омбудсмана\"",
        ],
      },
      {
        time: "11:30-11:40",
        title: "Финансовая кибербезопасность",
        speakers: [
          "Хайлудаев Замир Акимович, Руководитель подразделения внутренней и информационной безопасности Постоянного Представительства Национального Банка Республики Казахстан в г. Алматы",
        ],
      },
      {
        time: "11:40-11:50",
        title: "Комплаенс-контроль в финансовых организациях: внутренний контроль, управление рисками и противодействие отмыванию доходов и финансированию терроризма",
        speakers: [
          "Омиржанов Талгат Галымович, Международный сертифицированный эксперт по вопросам внутреннего контроля, противодействия отмыванию доходов, полученных преступным путем, и финансированию терроризма",
        ],
      },
      {
        time: "11:50-12:00",
        title: "Запуск стартапа с помощью AI за один день",
        speakers: ["Адамов Далер, стартап-эдвайзер, партнер проекта AI Startify Incubator"],
      },
      {
        time: "12:40-12:50",
        title: "Сессия вопросов и ответов",
        speakers: [],
      },
      {
        time: "12:50-13:00",
        title: "Подведение итогов и заключительное слово",
        speakers: [],
      },
    ],
  },
  kk: {
    lang: "kk",
    pageTitle: "Fin Hub AEC программа",
    switcherLabel: "Тілді ауыстыру",
    placeLabel: "Өтетін орны:",
    place: "Алматы қаласы, Алматы экономикалық колледжі, Гоголь көшесі, 124",
    dateLabel: "Өтетін күні мен уақыты:",
    date: "23 сәуір 2026 ж., 9:30–13:00",
    sessions: [
      {
        time: "9:30-10:00",
        title: "Қатысушыларды тіркеу",
        speakers: [],
      },
      {
        time: "",
        title: "Кофе-брейк",
        speakers: [],
      },
      {
        time: "10:00-10:10",
        title: "Алматы экономикалық колледжінің директоры, т.ғ.д., профессор Қасымбек Жақсыбай Нұрлыбайұлының алғы сөзі",
        speakers: [],
      },
      {
        time: "10:10-10:20",
        title: "Халықтың қаржылық сауаттылығы — Қазақстан азаматтарының әл-ауқатының негізі",
        speakers: ["Гадильбек Аким, ҚР Қаржы нарығын реттеу және дамыту Агенттігінің бас сарапшысы"],
      },
      {
        time: "10:20-10:35",
        title: "Төлем құралдарының болашағы, цифрлық валюталар және банкаралық QR-төлемдердің дамуы",
        speakers: [
          "Дмитрий Акмаев, Қазақстан Республикасы Ұлттық Банкінің Ұлттық төлем корпорациясының PR-директоры",
        ],
      },
      {
        time: "10:35-10:45",
        title: "Қаржы саласындағы цифрлық қауіпсіздік: клиенттер үшін негізі тәуекелдер, оларды алдын алу жолдары және іс-тәжірибе",
        speakers: [
          "Халина Мира Унтушевна, Halyk Bank PR басқармасының басшысы",
          "Жолмагамбетов Ермек Сапаргалиевич, Halyk Bank «Business-to-business» сату және сервис департаментінің директоры",
        ],
      },
      {
        time: "10:45-10:55",
        title: "Алаяқтық және дропперлік",
        speakers: ["Кульпеисова Салтанат, Home Credit Bank-тің аналитикалық қамтамасыз ету бөлімінің басшысы"],
      },
      {
        time: "10:55-11:15",
        title: "Қаржылық киберқауіпсіздік: цифрлық кеңістікте деректер мен қаражатты қалай сақтау керек",
        speakers: [
          "Анатолий Пудель, Freedom Holding Corp. техникалық даму басқармасының, ақпараттық қауіпсіздік жөніндегі директоры",
        ],
      },
      {
        time: "11:15-11:30",
        title: "Банктік қызметтерді қауіпсіз пайдалану: әрбір клиент білуге тиіс негізгі қағидалар",
        speakers: [
          "Ибрагимов Руслан Фархатович, «Банктік омбудсман кеңсесі» ЖМ, Өтініштерді қарау және талдау басқармасының басшысы",
          "Адайбаев Батыр Жарасович, «Банктік омбудсман кеңсесі» ЖМ, Заң бөлімінің басшысы",
        ],
      },
      {
        time: "11:30-11:40",
        title: "Қаржылық киберқауіпсіздік",
        speakers: [
          "Хайлудаев Замир Акимұлы, Қазақстан Республикасы Ұлттық Банкінің Алматы қаласындағы тұрақты өкілдігінің ішкі және ақпараттық қауіпсіздік бөлімшесінің басшысы",
        ],
      },
      {
        time: "11:40-11:50",
        title: "Қаржы ұйымдарындағы комплаенс-бақылау: ішкі бақылау, тәуекелдерді басқару және кірістерді жылыстатуға және терроризмді қаржыландыруға қарсы іс-қимыл",
        speakers: [
          "Омиржанов Талгат Галымович, ішкі бақылау, қылмыстық жолмен алынған кірістерді жылыстатуға және терроризмді қаржыландыруға қарсы іс-қимыл мәселелері бойынша Халықаралық сертификатталған сарапшы",
        ],
      },
      {
        time: "11:50-12:00",
        title: "AI көмегімен стартапты бір күнде іске қосу",
        speakers: ["Адамов Далер, стартап-кеңесші, AI Startify Incubator жобасының серіктесі"],
      },
      {
        time: "12:40-12:50",
        title: "Сұрақ-жауап сессиясы",
        speakers: [],
      },
      {
        time: "12:50-13:00",
        title: "Қорытындылау",
        speakers: [],
      },
    ],
  },
};

const pageTitle = document.getElementById("page-title");
const placeLabel = document.getElementById("place-label");
const placeValue = document.getElementById("place-value");
const dateLabel = document.getElementById("date-label");
const dateValue = document.getElementById("date-value");
const timeline = document.getElementById("timeline");
const languageSwitcher = document.getElementById("language-switcher");
const switchButtons = Array.from(languageSwitcher.querySelectorAll("[data-locale]"));

function detectInitialLocale() {
  const savedLocale = window.localStorage.getItem(storageKey);
  if (savedLocale && content[savedLocale]) {
    return savedLocale;
  }

  const browserLanguages = navigator.languages || [navigator.language || "ru"];
  return browserLanguages.some((locale) => locale.toLowerCase().startsWith("kk")) ? "kk" : "ru";
}

function createSessionItem(session, index) {
  const item = document.createElement("li");
  item.className = "session";
  item.style.setProperty("--session-delay", `${index * 48}ms`);

  if (!session.time) {
    item.classList.add("session--continuation");
  }

  const time = document.createElement("div");
  time.className = "session__time";
  time.textContent = session.time;
  time.setAttribute("aria-hidden", session.time ? "false" : "true");

  const card = document.createElement("article");
  card.className = "session__card";

  const title = document.createElement("h3");
  title.className = "session__title";
  title.textContent = session.title;
  card.append(title);

  if (session.speakers.length > 0) {
    const speakers = document.createElement("div");
    speakers.className = "session__speakers";

    session.speakers.forEach((speaker) => {
      const line = document.createElement("p");
      line.className = "session__speaker";
      line.textContent = speaker;
      speakers.append(line);
    });

    card.append(speakers);
  }

  item.append(time, card);
  return item;
}

function render(locale) {
  const localeData = content[locale];

  document.documentElement.lang = localeData.lang;
  document.title = localeData.pageTitle;
  languageSwitcher.setAttribute("aria-label", localeData.switcherLabel);

  pageTitle.textContent = localeData.pageTitle;
  placeLabel.textContent = localeData.placeLabel;
  placeValue.textContent = localeData.place;
  dateLabel.textContent = localeData.dateLabel;
  dateValue.textContent = localeData.date;

  timeline.replaceChildren(...localeData.sessions.map(createSessionItem));

  switchButtons.forEach((button) => {
    const isActive = button.dataset.locale === locale;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", isActive ? "true" : "false");
  });
}

switchButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const nextLocale = button.dataset.locale;
    if (!content[nextLocale]) {
      return;
    }

    window.localStorage.setItem(storageKey, nextLocale);
    render(nextLocale);
  });
});

render(detectInitialLocale());
