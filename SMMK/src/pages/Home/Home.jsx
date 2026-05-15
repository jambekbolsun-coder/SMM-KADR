import "./Home.css";

export default function Home() {
  return (
    <main className="home">
      <HeroSection />
      <StatsSection />
      <WhyUsSection />
      <PackagesPreview />
      <ProcessSection />
      <CTASection />
    </main>
  );
}

/* ─── HERO ─────────────────────────────────────────────── */
function HeroSection() {
  return (
    <section className="hero">
      <div className="hero__bg">
        <div className="hero__grid" />
        <div className="hero__glow" />
      </div>
      <div className="hero__content">
        <div className="hero__badge">
          <span className="hero__badge-dot" />
          SMM-агентство №1 в Кыргызстане
        </div>
        <h1 className="hero__title">
          Контент, который<br />
          <span className="hero__accent">продаёт</span> и<br />
          <span className="hero__accent">привлекает</span>
        </h1>
        <p className="hero__sub">
          Мы снимаем, монтируем, продвигаем и доводим ваш бренд
          до нужной аудитории. Полный цикл SMM под ключ.
        </p>
        <div className="hero__actions">
          <button className="hero__btn-main">Оставить заявку</button>
          <button className="hero__btn-ghost">Смотреть услуги</button>
        </div>
        <div className="hero__tags">
          <span>#Мобилограф</span>
          <span>#Таргетинг</span>
          <span>#Монтаж</span>
          <span>#Амбассадор</span>
          <span>#Контент</span>
        </div>
      </div>
      <div className="hero__visual">
        <div className="hero__card hero__card--main">
          <div className="hero__card-icon">📹</div>
          <div>
            <div className="hero__card-num">8 видео</div>
            <div className="hero__card-label">в месяц</div>
          </div>
        </div>
        <div className="hero__card hero__card--float1">
          <div className="hero__card-icon">🎯</div>
          <div>
            <div className="hero__card-num">×3</div>
            <div className="hero__card-label">охват за месяц</div>
          </div>
        </div>
        <div className="hero__card hero__card--float2">
          <div className="hero__card-icon">🚀</div>
          <div>
            <div className="hero__card-num">от 12 500 сом</div>
            <div className="hero__card-label">старт проекта</div>
          </div>
        </div>
        <div className="hero__ring hero__ring--1" />
        <div className="hero__ring hero__ring--2" />
      </div>
    </section>
  );
}

/* ─── STATS ─────────────────────────────────────────────── */
function StatsSection() {
  const stats = [
    { num: "50+", label: "Проектов реализовано" },
    { num: "3×", label: "Средний рост охвата" },
    { num: "20", label: "Специалистов в команде" },
    { num: "1 год", label: "На рынке Кыргызстана" },
  ];
  return (
    <section className="stats">
      {stats.map((s) => (
        <div key={s.label} className="stats__item">
          <span className="stats__num">{s.num}</span>
          <span className="stats__label">{s.label}</span>
        </div>
      ))}
    </section>
  );
}

/* ─── WHY US ─────────────────────────────────────────────── */
function WhyUsSection() {
  const items = [
    {
      icon: "🎬",
      title: "Полный цикл производства",
      text: "От сценария до публикации. Мобилограф, монтаж, постпродакшн — всё внутри команды.",
    },
    {
      icon: "📊",
      title: "Таргетированная реклама",
      text: "Настраиваем рекламу точно на вашу аудиторию. Каждый сом работает на результат.",
    },
    {
      icon: "🤝",
      title: "Амбассадор вашего бренда",
      text: "Живое лицо бренда, которое доносит ценности и строит доверие с аудиторией.",
    },
    {
      icon: "📅",
      title: "Менеджер проекта 24/7",
      text: "Ваш личный менеджер держит все процессы под контролем и всегда на связи.",
    },
    {
      icon: "✍️",
      title: "Контент и сценарии",
      text: "Пишем продающие сценарии, посты и сторис, адаптированные под вашу нишу.",
    },
    {
      icon: "🎨",
      title: "Графика и дизайн",
      text: "До 10 дизайн-постов в месяц. Единый стиль, который выделяет вас среди конкурентов.",
    },
  ];
  return (
    <section className="whyus">
      <div className="section-header">
        <p className="section-tag">Почему мы</p>
        <h2 className="section-title">Всё, что нужно для роста в соцсетях</h2>
        <p className="section-sub">
          Одна команда закрывает все задачи — от съёмки до аналитики.
          Никаких фрилансеров, никаких пропавших дедлайнов.
        </p>
      </div>
      <div className="whyus__grid">
        {items.map((item) => (
          <div key={item.title} className="whyus__card">
            <span className="whyus__icon">{item.icon}</span>
            <h3 className="whyus__card-title">{item.title}</h3>
            <p className="whyus__card-text">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── PACKAGES PREVIEW ──────────────────────────────────── */
function PackagesPreview() {
  const packages = [
    {
      tag: "Разово",
      name: "Базовый",
      price: "12 500",
      color: "card--gray",
      features: ["Амбассадор", "Мобилограф", "Таргетолог", "Монтаж и постпродакшн"],
    },
    {
      tag: "Месяц",
      name: "Стандарт",
      price: "65 000",
      color: "card--orange",
      popular: true,
      features: ["8 видео в месяц", "Отдел маркетинга", "Мобилограф", "Амбассадор", "Таргетолог", "Менеджер проекта"],
    },
    {
      tag: "Месяц",
      name: "Расширенный",
      price: "85 000",
      color: "card--dark",
      features: ["Всё из Стандарта", "Сторисмейкер", "Графический дизайнер", "До 10 постов в месяц"],
    },
  ];
  return (
    <section className="packages-preview">
      <div className="section-header">
        <p className="section-tag">Наши пакеты</p>
        <h2 className="section-title">Выберите свой формат</h2>
        <p className="section-sub">Разовые услуги или полное месячное ведение — у нас есть решение под любой запрос.</p>
      </div>
      <div className="packages-preview__grid">
        {packages.map((pkg) => (
          <div key={pkg.name} className={`pkg-card ${pkg.color} ${pkg.popular ? "pkg-card--popular" : ""}`}>
            {pkg.popular && <div className="pkg-card__badge">Популярный</div>}
            <div className="pkg-card__tag">{pkg.tag}</div>
            <div className="pkg-card__name">{pkg.name}</div>
            <div className="pkg-card__price">
              {pkg.price} <span>сом</span>
            </div>
            <ul className="pkg-card__features">
              {pkg.features.map((f) => (
                <li key={f}>
                  <span className="pkg-card__check">✓</span> {f}
                </li>
              ))}
            </ul>
            <button className="pkg-card__btn">Выбрать пакет</button>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── PROCESS ───────────────────────────────────────────── */
function ProcessSection() {
  const steps = [
    { num: "01", title: "Заявка", text: "Оставляете заявку — мы связываемся в течение 1 часа." },
    { num: "02", title: "Анализ", text: "Изучаем вашу нишу, конкурентов и целевую аудиторию." },
    { num: "03", title: "Стратегия", text: "Разрабатываем контент-план и план продвижения." },
    { num: "04", title: "Производство", text: "Снимаем, монтируем, пишем тексты и запускаем рекламу." },
    { num: "05", title: "Результат", text: "Отчётность, аналитика и рост показателей каждый месяц." },
  ];
  return (
    <section className="process">
      <div className="section-header">
        <p className="section-tag">Как мы работаем</p>
        <h2 className="section-title">5 шагов до результата</h2>
      </div>
      <div className="process__steps">
        {steps.map((step, i) => (
          <div key={step.num} className="process__step">
            <div className="process__step-num">{step.num}</div>
            {i < steps.length - 1 && <div className="process__step-line" />}
            <h3 className="process__step-title">{step.title}</h3>
            <p className="process__step-text">{step.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── CTA ───────────────────────────────────────────────── */
function CTASection() {
  return (
    <section className="cta">
      <div className="cta__glow" />
      <p className="section-tag">Готовы начать?</p>
      <h2 className="cta__title">Давайте развивать ваш бренд вместе</h2>
      <p className="cta__sub">
        Первая консультация бесплатно. Напишите нам в WhatsApp или оставьте заявку.
      </p>
      <div className="cta__actions">
        <button className="hero__btn-main">Оставить заявку</button>
        <a
          href="https://wa.me/996503030018"
          target="_blank"
          rel="noreferrer"
          className="cta__wa"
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