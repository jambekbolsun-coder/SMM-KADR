import "./About.css";

export default function About() {
  return (
    <main className="about">
      <AboutHero />
      <AboutMission />
      <AboutValues />
      <AboutNumbers />
      <AboutClients />
      <AboutCTA />
    </main>
  );
}

/* ─── HERO ──────────────────────────────────────────────── */
function AboutHero() {
  return (
    <section className="ab-hero">
      <div className="ab-hero__bg" />
      <div className="ab-hero__content">
        <p className="section-tag">О нас</p>
        <h1 className="ab-hero__title">
          Мы — команда,<br />
          которая делает<br />
          <span className="ab-accent">бренды живыми</span>
        </h1>
        <p className="ab-hero__sub">
          СММКАДР — это не просто агентство. Это полноценный отдел
          маркетинга, который работает на результат. Мы снимаем,
          продвигаем и строим доверие между бизнесом и аудиторией.
        </p>
      </div>
      <div className="ab-hero__side">
        <div className="ab-hero__card">
          <span className="ab-hero__card-year">2022</span>
          <span className="ab-hero__card-label">Год основания</span>
        </div>
        <div className="ab-hero__card ab-hero__card--orange">
          <span className="ab-hero__card-year">Бишкек</span>
          <span className="ab-hero__card-label">Кыргызстан</span>
        </div>
        <div className="ab-hero__card">
          <span className="ab-hero__card-year">50+</span>
          <span className="ab-hero__card-label">Проектов</span>
        </div>
      </div>
    </section>
  );
}

/* ─── MISSION ───────────────────────────────────────────── */
function AboutMission() {
  return (
    <section className="ab-mission">
      <div className="ab-container">
        <div className="ab-mission__grid">
          <div className="ab-mission__left">
            <p className="section-tag">Наша миссия</p>
            <h2 className="ab-mission__title">
              Помогаем бизнесу расти через сильный контент
            </h2>
            <p className="ab-mission__text">
              Мы верим, что каждый бизнес заслуживает профессионального
              присутствия в соцсетях. Наша задача — сделать так, чтобы
              ваш бренд выглядел убедительно, говорил на языке аудитории
              и постоянно рос.
            </p>
            <p className="ab-mission__text">
              Мы не просто создаём контент — мы выстраиваем стратегию,
              которая приводит реальных клиентов и строит долгосрочный
              имидж бренда в цифровом пространстве.
            </p>
            <div className="ab-mission__tags">
              <span>Честность</span>
              <span>Результат</span>
              <span>Системность</span>
              <span>Креатив</span>
            </div>
          </div>
          <div className="ab-mission__right">
            <div className="ab-mission__quote">
              <span className="ab-mission__quote-mark">"</span>
              <p>
                Мы создаём не просто красивые видео —
                мы создаём инструменты продаж, которые
                работают 24/7 за вас.
              </p>
              <div className="ab-mission__quote-author">
                <div className="ab-mission__quote-avatar">РБ</div>
                <div>
                  <strong>Рамиль</strong>
                  <span>Основатель СММКАДР</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── VALUES ────────────────────────────────────────────── */
function AboutValues() {
  const values = [
    {
      icon: "🎯",
      title: "Ориентация на результат",
      text: "Каждое действие измеримо. Мы отслеживаем показатели и корректируем стратегию, пока не добьёмся роста.",
    },
    {
      icon: "🤝",
      title: "Прозрачность",
      text: "Никаких скрытых платежей. Фиксированные цены, понятный договор, еженедельная отчётность.",
    },
    {
      icon: "⚡",
      title: "Скорость и дедлайны",
      text: "Мы уважаем ваше время. Контент выходит по плану — без задержек и сюрпризов.",
    },
    {
      icon: "🧠",
      title: "Глубокое понимание ниши",
      text: "Перед стартом мы изучаем вашу отрасль, конкурентов и аудиторию. Контент создаётся не наугад.",
    },
    {
      icon: "🔥",
      title: "Страсть к контенту",
      text: "Мы любим то, что делаем. Каждый проект — это вызов, который мы принимаем с энтузиазмом.",
    },
    {
      icon: "📈",
      title: "Долгосрочное партнёрство",
      text: "Наши клиенты остаются с нами месяцами. Мы строим отношения, а не просто выполняем заказы.",
    },
  ];

  return (
    <section className="ab-values">
      <div className="ab-container">
        <div className="section-header">
          <p className="section-tag">Наши ценности</p>
          <h2 className="section-title">Что нами движет</h2>
          <p className="section-sub">
            Принципы, которые лежат в основе каждого проекта и каждого решения нашей команды.
          </p>
        </div>
        <div className="ab-values__grid">
          {values.map((v) => (
            <div key={v.title} className="ab-values__card">
              <span className="ab-values__icon">{v.icon}</span>
              <h3 className="ab-values__title">{v.title}</h3>
              <p className="ab-values__text">{v.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── NUMBERS ───────────────────────────────────────────── */
function AboutNumbers() {
  const nums = [
    { num: "50+",    label: "Проектов реализовано",        icon: "🚀" },
    { num: "3×",     label: "Средний рост охвата клиентов", icon: "📈" },
    { num: "8",      label: "Видео производим в месяц",    icon: "📹" },
    { num: "100%",   label: "Клиентов получают отчёты",    icon: "📊" },
    { num: "2+ лет", label: "Опыта на рынке Кыргызстана",  icon: "🏆" },
    { num: "24/7",   label: "Менеджер проекта на связи",   icon: "💬" },
  ];

  return (
    <section className="ab-numbers">
      <div className="ab-numbers__bg" />
      <div className="ab-container">
        <div className="section-header">
          <p className="section-tag">Цифры</p>
          <h2 className="section-title">СММКАДР в числах</h2>
        </div>
        <div className="ab-numbers__grid">
          {nums.map((n) => (
            <div key={n.label} className="ab-numbers__item">
              <span className="ab-numbers__icon">{n.icon}</span>
              <span className="ab-numbers__num">{n.num}</span>
              <span className="ab-numbers__label">{n.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── CLIENTS ───────────────────────────────────────────── */
function AboutClients() {
  const reviews = [
    {
      name: "Айгерим М.",
      business: "Магазин одежды, Бишкек",
      text: "После месяца работы с СММКАДР охват вырос в 3 раза, а в директ начали писать клиенты сами. Очень доволен результатом!",
      init: "АМ",
    },
    {
      name: "Бакыт К.",
      business: "Ресторан, Бишкек",
      text: "Профессиональная команда. Всё чётко по срокам, контент выглядит дорого. Рекомендую всем, кто хочет развивать Instagram.",
      init: "БК",
    },
    {
      name: "Нурия Т.",
      business: "Beauty-студия",
      text: "Работаем уже 4 месяца. Количество записей через Instagram выросло значительно. Амбассадор отлично доносит атмосферу студии.",
      init: "НТ",
    },
  ];

  return (
    <section className="ab-clients">
      <div className="ab-container">
        <div className="section-header">
          <p className="section-tag">Отзывы</p>
          <h2 className="section-title">Что говорят наши клиенты</h2>
        </div>
        <div className="ab-clients__grid">
          {reviews.map((r) => (
            <div key={r.name} className="ab-clients__card">
              <div className="ab-clients__stars">★★★★★</div>
              <p className="ab-clients__text">"{r.text}"</p>
              <div className="ab-clients__author">
                <div className="ab-clients__avatar">{r.init}</div>
                <div>
                  <strong>{r.name}</strong>
                  <span>{r.business}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── CTA ───────────────────────────────────────────────── */
function AboutCTA() {
  return (
    <section className="ab-cta">
      <div className="ab-cta__glow" />
      <p className="section-tag">Начнём?</p>
      <h2 className="ab-cta__title">Станьте нашим следующим успешным проектом</h2>
      <p className="ab-cta__sub">
        Первая консультация бесплатно. Разберём вашу нишу и предложим стратегию.
      </p>
      <div className="ab-cta__actions">
        <button className="ab-cta__btn-main">Оставить заявку</button>
        <a
          href="https://wa.me/996503030018"
          target="_blank"
          rel="noreferrer"
          className="ab-cta__wa"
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