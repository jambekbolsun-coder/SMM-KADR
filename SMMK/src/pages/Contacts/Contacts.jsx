import "./Contacts.css";

export default function Contacts() {
  return (
    <main className="contacts">
      <ContactsHero />
      <ContactsMain />
      <ContactsMap />
      <ContactsFAQ />
    </main>
  );
}

/* ─── HERO ──────────────────────────────────────────────── */
function ContactsHero() {
  return (
    <section className="ct-hero">
      <div className="ct-hero__bg" />
      <p className="section-tag">Контакты</p>
      <h1 className="ct-hero__title">Свяжитесь с нами</h1>
      <p className="ct-hero__sub">
        Готовы обсудить ваш проект? Напишите нам — ответим в течение часа.
        Первая консультация всегда бесплатна.
      </p>
    </section>
  );
}

/* ─── MAIN BLOCK ─────────────────────────────────────────── */
function ContactsMain() {
  return (
    <section className="ct-main">
      <div className="ct-container">
        <div className="ct-main__grid">

          {/* LEFT — форма */}
          <div className="ct-form-wrap">
            <h2 className="ct-form__title">Оставить заявку</h2>
            <p className="ct-form__sub">
              Заполните форму — мы свяжемся с вами и подберём оптимальный пакет.
            </p>
            <form className="ct-form" onSubmit={(e) => e.preventDefault()}>
              <div className="ct-form__row">
                <div className="ct-form__field">
                  <label className="ct-form__label">Ваше имя</label>
                  <input
                    type="text"
                    className="ct-form__input"
                    placeholder="Айгерим"
                  />
                </div>
                <div className="ct-form__field">
                  <label className="ct-form__label">Номер телефона</label>
                  <input
                    type="tel"
                    className="ct-form__input"
                    placeholder="+996 500 000 000"
                  />
                </div>
              </div>
              <div className="ct-form__field">
                <label className="ct-form__label">Название бизнеса</label>
                <input
                  type="text"
                  className="ct-form__input"
                  placeholder="Ваш магазин / бренд"
                />
              </div>
              <div className="ct-form__field">
                <label className="ct-form__label">Интересующий пакет</label>
                <select className="ct-form__select">
                  <option value="">Выберите пакет</option>
                  <option>Базовый — 12 500 сом (разово)</option>
                  <option>Продвинутый — 15 000 сом (разово)</option>
                  <option>Стандарт — 65 000 сом/мес</option>
                  <option>Расширенный — 85 000 сом/мес</option>
                  <option>Не знаю, нужна консультация</option>
                </select>
              </div>
              <div className="ct-form__field">
                <label className="ct-form__label">Расскажите о вашем проекте</label>
                <textarea
                  className="ct-form__textarea"
                  placeholder="Чем занимается ваш бизнес? Какие цели хотите достичь?"
                  rows={4}
                />
              </div>
              <button type="submit" className="ct-form__submit">
                Отправить заявку
              </button>
              <p className="ct-form__note">
                Нажимая кнопку, вы соглашаетесь с обработкой персональных данных
              </p>
            </form>
          </div>

          {/* RIGHT — контакты */}
          <div className="ct-info">
            <div className="ct-info__block">
              <h3 className="ct-info__title">Напишите напрямую</h3>
              <a
                href="https://wa.me/996503030018"
                target="_blank"
                rel="noreferrer"
                className="ct-info__social ct-info__social--wa"
              >
                <div className="ct-info__social-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.558 4.17 1.558 5.943L.057 23.571a.75.75 0 0 0 .915.937l5.85-1.53A11.95 11.95 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75a9.705 9.705 0 0 1-4.95-1.355l-.355-.21-3.676.963.98-3.572-.23-.368A9.715 9.715 0 0 1 2.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z"/>
                  </svg>
                </div>
                <div>
                  <span className="ct-info__social-label">WhatsApp</span>
                  <span className="ct-info__social-val">+996 503 030 018</span>
                </div>
                <span className="ct-info__social-arrow">→</span>
              </a>
              <a
                href="https://instagram.com/"
                target="_blank"
                rel="noreferrer"
                className="ct-info__social ct-info__social--ig"
              >
                <div className="ct-info__social-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
                  </svg>
                </div>
                <div>
                  <span className="ct-info__social-label">Instagram</span>
                  <span className="ct-info__social-val">@smmkadr</span>
                </div>
                <span className="ct-info__social-arrow">→</span>
              </a>
            </div>

            <div className="ct-info__block">
              <h3 className="ct-info__title">Детали</h3>
              <ul className="ct-info__list">
                <li className="ct-info__item">
                  <span className="ct-info__item-icon">📍</span>
                  <div>
                    <span className="ct-info__item-label">Адрес</span>
                    <span className="ct-info__item-val">Бишкек, Кыргызстан</span>
                  </div>
                </li>
                <li className="ct-info__item">
                  <span className="ct-info__item-icon">🕐</span>
                  <div>
                    <span className="ct-info__item-label">Режим работы</span>
                    <span className="ct-info__item-val">Пн–Пт, 9:00–18:00</span>
                  </div>
                </li>
                <li className="ct-info__item">
                  <span className="ct-info__item-icon">⚡</span>
                  <div>
                    <span className="ct-info__item-label">Время ответа</span>
                    <span className="ct-info__item-val">В течение 1 часа</span>
                  </div>
                </li>
                <li className="ct-info__item">
                  <span className="ct-info__item-icon">🎁</span>
                  <div>
                    <span className="ct-info__item-label">Первая консультация</span>
                    <span className="ct-info__item-val ct-info__item-val--orange">Бесплатно</span>
                  </div>
                </li>
              </ul>
            </div>

            <div className="ct-info__block ct-info__block--cta">
              <p className="ct-info__cta-text">
                Не хотите заполнять форму? Просто напишите нам — и мы сами всё уточним.
              </p>
              <a
                href="https://wa.me/996503030018?text=Привет! Хочу узнать про ваши услуги"
                target="_blank"
                rel="noreferrer"
                className="ct-info__cta-btn"
              >
                Написать прямо сейчас
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

/* ─── MAP ────────────────────────────────────────────────── */
function ContactsMap() {
  return (
    <section className="ct-map">
      <div className="ct-container">
        <div className="section-header">
          <p className="section-tag">Где мы</p>
          <h2 className="section-title">Мы в Бишкеке</h2>
          <p className="section-sub">
            Работаем по всему Кыргызстану. Встречи проводим в Бишкеке
            или онлайн — как вам удобнее.
          </p>
        </div>
        <div className="ct-map__wrap">
          <iframe
            title="СММКАДР на карте"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d93694.91!2d74.5697!3d42.8746!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x389eb7dffffffff%3A0x0!2zQmlzaGtlaw!5e0!3m2!1sru!2skg!4v1"
            width="100%"
            height="420"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="ct-map__iframe"
          />
          <div className="ct-map__overlay">
            <div className="ct-map__pin">
              <span>📍</span>
              <div>
                <strong>СММКАДР</strong>
                <p>Бишкек, Кыргызстан</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── FAQ ────────────────────────────────────────────────── */
function ContactsFAQ() {
  const faqs = [
    {
      q: "Как быстро вы отвечаете?",
      a: "В рабочее время (Пн–Пт, 9:00–18:00) отвечаем в течение часа. В выходные — в понедельник утром.",
    },
    {
      q: "Можно ли встретиться лично?",
      a: "Да, проводим встречи в Бишкеке. Также доступны онлайн-созвоны через Zoom или WhatsApp.",
    },
    {
      q: "Работаете ли вы с другими городами?",
      a: "Да, рассматриваем проекты из других городов Кыргызстана. Съёмки обсуждаются отдельно.",
    },
    {
      q: "Нужен ли договор?",
      a: "Да, мы работаем по договору. Это защищает обе стороны и фиксирует все условия сотрудничества.",
    },
  ];

  return (
    <section className="ct-faq">
      <div className="ct-container">
        <div className="section-header">
          <p className="section-tag">FAQ</p>
          <h2 className="section-title">Частые вопросы</h2>
        </div>
        <div className="ct-faq__grid">
          {faqs.map((f) => (
            <div key={f.q} className="ct-faq__item">
              <h3 className="ct-faq__q">{f.q}</h3>
              <p className="ct-faq__a">{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}