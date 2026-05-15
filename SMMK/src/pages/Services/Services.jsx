import "./Services.css";

export default function Services() {
  return (
    <main className="services">
      <ServicesHero />
      <MonthlyPackages />
      <OneTimePackages />
      <CompareTable />
      <ServicesFAQ />
      <ServicesCTA />
    </main>
  );
}

/* ─── HERO ──────────────────────────────────────────────── */
function ServicesHero() {
  return (
    <section className="srv-hero">
      <div className="srv-hero__bg" />
      <p className="section-tag">Наши услуги</p>
      <h1 className="srv-hero__title">Пакеты и цены</h1>
      <p className="srv-hero__sub">
        Выберите формат работы — разовая съёмка или полное месячное
        ведение вашего SMM. Прозрачные цены, фиксированный результат.
      </p>
      <div className="srv-hero__pills">
        <span>📹 Видеопроизводство</span>
        <span>🎯 Таргетинг</span>
        <span>✍️ Контент</span>
        <span>🎨 Дизайн</span>
        <span>🤝 Амбассадор</span>
        <span>📊 Аналитика</span>
      </div>
    </section>
  );
}

/* ─── MONTHLY PACKAGES ──────────────────────────────────── */
function MonthlyPackages() {
  const packages = [
    {
      tag: "Месячный пакет",
      name: "СТАНДАРТ",
      price: "65 000",
      videos: "8 видео в месяц",
      popular: false,
      accent: false,
      description:
        "Идеально для малого и среднего бизнеса, который хочет стабильное присутствие в соцсетях с профессиональной командой.",
      items: [
        { role: "Отдел маркетинга (ОМ)", price: "20 000" },
        { role: "Мобилограф", price: "15 000" },
        { role: "Амбассадор", price: "10 000" },
        { role: "Таргетолог", price: "7 000" },
        { role: "Менеджер проекта", price: "6 000" },
        { role: "Контент и сценарии", price: "7 000" },
      ],
    },
    {
      tag: "Месячный пакет",
      name: "РАСШИРЕННЫЙ",
      price: "85 000",
      videos: "8 видео в месяц",
      popular: true,
      accent: true,
      description:
        "Для брендов, которым важен единый визуальный стиль, активные сторис и полное покрытие всех каналов продвижения.",
      items: [
        { role: "Отдел маркетинга (ОМ)", price: "20 000", base: true },
        { role: "Мобилограф", price: "15 000", base: true },
        { role: "Амбассадор", price: "10 000", base: true },
        { role: "Таргетолог", price: "7 000", base: true },
        { role: "Менеджер проекта", price: "6 000", base: true },
        { role: "Контент и сценарии", price: "7 000", base: true },
        { role: "Сторисмейкер", price: "10 000", extra: true },
        { role: "Графический дизайнер", price: "10 000", extra: true, note: "до 10 постов/мес" },
      ],
    },
  ];

  return (
    <section className="monthly">
      <div className="services__container">
        <div className="section-header">
          <p className="section-tag">Ежемесячно</p>
          <h2 className="section-title">Месячные пакеты</h2>
          <p className="section-sub">
            Полная команда специалистов на постоянной основе.
            Платите один раз — получаете весь отдел маркетинга.
          </p>
        </div>
        <div className="monthly__grid">
          {packages.map((pkg) => (
            <MonthlyCard key={pkg.name} pkg={pkg} />
          ))}
        </div>
      </div>
    </section>
  );
}

function MonthlyCard({ pkg }) {
  return (
    <div className={`m-card ${pkg.accent ? "m-card--accent" : ""}`}>
      {pkg.popular && <div className="m-card__popular">Популярный выбор</div>}
      <div className="m-card__head">
        <span className="m-card__tag">{pkg.tag}</span>
        <h3 className="m-card__name">{pkg.name}</h3>
        <p className="m-card__desc">{pkg.description}</p>
        <div className="m-card__price-row">
          <div className="m-card__price">
            {pkg.price} <span>сом / мес</span>
          </div>
          <div className="m-card__videos">
            <span className="m-card__videos-icon">📹</span>
            {pkg.videos}
          </div>
        </div>
      </div>

      <div className="m-card__divider" />

      <div className="m-card__body">
        <p className="m-card__includes-label">Что входит:</p>
        <ul className="m-card__list">
          {pkg.items.map((item) => (
            <li key={item.role} className={`m-card__item ${item.extra ? "m-card__item--extra" : ""}`}>
              <div className="m-card__item-left">
                <span className={`m-card__check ${item.extra ? "extra" : ""}`}>
                  {item.extra ? "✦" : "✓"}
                </span>
                <div>
                  <span className="m-card__role">{item.role}</span>
                  {item.note && <span className="m-card__note">{item.note}</span>}
                </div>
              </div>
              <span className="m-card__item-price">{item.price} сом</span>
            </li>
          ))}
        </ul>
      </div>

      <button className={`m-card__btn ${pkg.accent ? "m-card__btn--accent" : ""}`}>
        Выбрать пакет
      </button>
    </div>
  );
}

/* ─── ONE-TIME PACKAGES ─────────────────────────────────── */
function OneTimePackages() {
  const packages = [
    {
      tag: "Разовая услуга",
      name: "БАЗОВЫЙ",
      price: "12 500",
      accent: false,
      description:
        "Разовая съёмка и продвижение. Подходит для быстрого старта, тестирования или отдельной акции.",
      items: [
        { role: "Амбассадор", price: "1 500" },
        { role: "Мобилограф", price: "2 500" },
        { role: "Отдел маркетинга (ОМ)", price: "2 000" },
        { role: "Менеджер проекта", price: "1 500" },
        { role: "Таргетолог", price: "2 000" },
        { role: "Монтаж и постпродакшн", price: "3 000" },
      ],
    },
    {
      tag: "Разовая услуга",
      name: "ПРОДВИНУТЫЙ",
      price: "15 000",
      accent: true,
      description:
        "Расширенная разовая съёмка с улучшенным мобилографом и усиленным отделом маркетинга для максимального результата.",
      items: [
        { role: "Амбассадор", price: "1 500" },
        { role: "Мобилограф", price: "4 000", upgraded: true },
        { role: "Отдел маркетинга (ОМ)", price: "2 500", upgraded: true },
        { role: "Менеджер проекта", price: "2 000", upgraded: true },
        { role: "Таргетолог", price: "2 000" },
        { role: "Монтаж и постпродакшн", price: "3 000" },
      ],
    },
  ];

  return (
    <section className="onetime">
      <div className="services__container">
        <div className="section-header">
          <p className="section-tag">Разово</p>
          <h2 className="section-title">Одноразовые услуги</h2>
          <p className="section-sub">
            Нужна разовая съёмка или запуск рекламы? Выбирайте
            одноразовый пакет без обязательств.
          </p>
        </div>
        <div className="onetime__grid">
          {packages.map((pkg) => (
            <OneTimeCard key={pkg.name} pkg={pkg} />
          ))}
        </div>
      </div>
    </section>
  );
}

function OneTimeCard({ pkg }) {
  return (
    <div className={`o-card ${pkg.accent ? "o-card--accent" : ""}`}>
      <div className="o-card__head">
        <span className="o-card__tag">{pkg.tag}</span>
        <h3 className="o-card__name">{pkg.name}</h3>
        <p className="o-card__desc">{pkg.description}</p>
        <div className="o-card__price">
          {pkg.price} <span>сом</span>
        </div>
        <div className="o-card__once-badge">Разовая оплата</div>
      </div>

      <div className="o-card__divider" />

      <ul className="o-card__list">
        {pkg.items.map((item) => (
          <li key={item.role} className="o-card__item">
            <div className="o-card__item-left">
              <span className="o-card__check">✓</span>
              <div>
                <span className="o-card__role">{item.role}</span>
                {item.upgraded && (
                  <span className="o-card__upgraded">↑ улучшено</span>
                )}
              </div>
            </div>
            <span className="o-card__item-price">{item.price} сом</span>
          </li>
        ))}
      </ul>

      <button className={`o-card__btn ${pkg.accent ? "o-card__btn--accent" : ""}`}>
        Заказать
      </button>
    </div>
  );
}

/* ─── COMPARE TABLE ─────────────────────────────────────── */
function CompareTable() {
  const rows = [
    { feature: "Отдел маркетинга",     base: true,  adv: true,  std: true,  ext: true  },
    { feature: "Мобилограф",           base: true,  adv: true,  std: true,  ext: true  },
    { feature: "Амбассадор",           base: true,  adv: true,  std: true,  ext: true  },
    { feature: "Таргетолог",           base: true,  adv: true,  std: true,  ext: true  },
    { feature: "Менеджер проекта",     base: true,  adv: true,  std: true,  ext: true  },
    { feature: "Монтаж / постпродакшн",base: true,  adv: true,  std: false, ext: false },
    { feature: "Контент и сценарии",   base: false, adv: false, std: true,  ext: true  },
    { feature: "Сторисмейкер",         base: false, adv: false, std: false, ext: true  },
    { feature: "Графический дизайнер", base: false, adv: false, std: false, ext: true  },
    { feature: "8 видео в месяц",      base: false, adv: false, std: true,  ext: true  },
  ];

  const cols = [
    { key: "base", label: "Базовый",     price: "12 500" },
    { key: "adv",  label: "Продвинутый", price: "15 000" },
    { key: "std",  label: "Стандарт",    price: "65 000" },
    { key: "ext",  label: "Расширенный", price: "85 000", highlight: true },
  ];

  return (
    <section className="compare">
      <div className="services__container">
        <div className="section-header">
          <p className="section-tag">Сравнение</p>
          <h2 className="section-title">Что входит в каждый пакет</h2>
        </div>
        <div className="compare__wrap">
          <table className="compare__table">
            <thead>
              <tr>
                <th className="compare__th-feat">Услуга / специалист</th>
                {cols.map((col) => (
                  <th key={col.key} className={`compare__th ${col.highlight ? "compare__th--hl" : ""}`}>
                    <div className="compare__th-name">{col.label}</div>
                    <div className="compare__th-price">{col.price} сом</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.feature} className="compare__row">
                  <td className="compare__td-feat">{row.feature}</td>
                  {cols.map((col) => (
                    <td key={col.key} className={`compare__td ${col.highlight ? "compare__td--hl" : ""}`}>
                      {row[col.key]
                        ? <span className="compare__yes">✓</span>
                        : <span className="compare__no">—</span>}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/* ─── FAQ ───────────────────────────────────────────────── */
function ServicesFAQ() {
  const faqs = [
    {
      q: "Как быстро вы начинаете работу после оплаты?",
      a: "Мы начинаем в течение 3 рабочих дней. За это время проводим бриф, анализируем нишу и составляем контент-план.",
    },
    {
      q: "Можно ли изменить пакет в процессе работы?",
      a: "Да, вы можете перейти на более расширенный пакет в любой момент. Переход обсуждается с менеджером проекта.",
    },
    {
      q: "Вы работаете только с Бишкеком?",
      a: "Основная работа ведётся в Бишкеке, но мы рассматриваем проекты из других городов Кыргызстана и удалённое сотрудничество.",
    },
    {
      q: "Кто такой амбассадор и зачем он нужен?",
      a: "Амбассадор — это живое лицо вашего бренда. Он снимается в видео, доносит ценности компании и создаёт доверие у аудитории.",
    },
    {
      q: "Что такое таргетированная реклама?",
      a: "Это платная реклама в Instagram/TikTok, которая показывается конкретной аудитории по возрасту, интересам и географии. Наш таргетолог настраивает её для максимальной отдачи.",
    },
    {
      q: "Есть ли у вас договор?",
      a: "Да, мы работаем официально. Перед началом сотрудничества подписывается договор с фиксированными условиями и сроками.",
    },
  ];

  return (
    <section className="srv-faq">
      <div className="services__container">
        <div className="section-header">
          <p className="section-tag">FAQ</p>
          <h2 className="section-title">Часто задаваемые вопросы</h2>
        </div>
        <div className="srv-faq__grid">
          {faqs.map((faq) => (
            <div key={faq.q} className="srv-faq__item">
              <h3 className="srv-faq__q">{faq.q}</h3>
              <p className="srv-faq__a">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── CTA ───────────────────────────────────────────────── */
function ServicesCTA() {
  return (
    <section className="srv-cta">
      <div className="srv-cta__glow" />
      <p className="section-tag">Не знаете что выбрать?</p>
      <h2 className="srv-cta__title">Получите бесплатную консультацию</h2>
      <p className="srv-cta__sub">
        Напишите нам — мы разберём вашу ситуацию и подберём
        оптимальный пакет под ваш бюджет и цели.
      </p>
      <div className="srv-cta__actions">
        <button className="srv-cta__btn-main">Оставить заявку</button>
        <a
          href="https://wa.me/996503030018"
          target="_blank"
          rel="noreferrer"
          className="srv-cta__wa"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
            <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.558 4.17 1.558 5.943L.057 23.571a.75.75 0 0 0 .915.937l5.85-1.53A11.95 11.95 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75a9.705 9.705 0 0 1-4.95-1.355l-.355-.21-3.676.963.98-3.572-.23-.368A9.715 9.715 0 0 1 2.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z"/>
          </svg>
          Написать в WhatsApp
        </a>
      </div>
    </section>
  );
}