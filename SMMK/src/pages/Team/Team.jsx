import "./Taem.css"
import aitbekImg from "../../assets/img/aitbek.png";
import aktanImg from "../../assets/img/aktan.png";
import arsenImg from "../../assets/img/arsen.jpeg";
import arturImg from "../../assets/img/artur.jpeg";
import asemaImg from "../../assets/img/asema.png";
import begimayImg from "../../assets/img/begimay.jpg";
import bekbolotImg from "../../assets/img/bekbolot.jpeg";
import datkaiymImg from "../../assets/img/datkaiym.png";
import dayanaImg from "../../assets/img/dayana.jpg";
import eldarImg from "../../assets/img/eldar.png";
import erlanImg from "../../assets/img/erlan.png";
import erzhanImg from "../../assets/img/erzhan.png";
import guzelImg from "../../assets/img/guzel.jpeg";
import meImg from "../../assets/img/me.png";
import radmirImg from "../../assets/img/radmir.jpeg";
import ramilImg from "../../assets/img/ramil1.jpeg";
import saikalImg from "../../assets/img/saikal.jpeg";
import salimaImg from "../../assets/img/salima.jpeg";
import tarielImg from "../../assets/img/tariel.png";


const team = [
  { name: "Айтбек Токтогулович", role: "Основатель", img: aitbekImg },
  { name: "Элдар Торокулов", role: "Сооснователь, Финансовый директор", img: eldarImg },
  { name: "Рамиль Кадыров", role: "Директор", img: ramilImg },
  { name: "Эржан Алкожоев", role: "Заместитель директора", img: erzhanImg },
  { name: "Бегимай", role: "РОП", img: begimayImg },
  { name: "Асема Исмаилбекова", role: "Менеджер", img: asemaImg },
  { name: "Артур Ибрагимов", role: "Амбассадор", img: arturImg },
  { name: "Гюзель", role: "Амбассадор", img: guzelImg },
  { name: "Салима", role: "Амбассадор", img: salimaImg },
  { name: "Эрлан", role: "Амбассадор", img: erlanImg },
  { name: "Ажыманова Даяна", role: "Амбассадор", img: dayanaImg },
  { name: "Джамалдинов Тариель", role: "Маркетолог", img: tarielImg },
  { name: "Арсен Абдрахманов", role: "Маркетолог", img: arsenImg },
  { name: "Радмир", role: "Маркетолог", img: radmirImg },
  { name: "Актан", role: "Мобилограф", img: aktanImg },
  { name: "Сайкал", role: "Мобилограф", img: saikalImg },
  { name: "Даткайым", role: "Мобилограф", img: datkaiymImg },
  { name: "Бекболот", role: "Мобилограф", img: bekbolotImg },
  { name: "Бекболсун", role: "Frontend-разработчик", img: meImg },
  { name: "Нават", role: "Frontend-разработчик", img: meImg },
];

const roleGroups = [
  { label: "Руководство",  roles: ["Основатель", "Сооснователь, Финансовый директор", "Директор", "Заместитель директора"] },
  { label: "Продажи",      roles: ["РОП", "Менеджер"] },
  { label: "Амбассадоры",  roles: ["Амбассадор"] },
  { label: "Маркетинг",    roles: ["Маркетолог"] },
  { label: "Мобилографы",  roles: ["Мобилограф"] },
  { label: "Программирование",   roles: ["Frontend-разработчик"] },
];

const roleColor = {
  "Руководство": "tag--red",
  "Продажи":     "tag--blue",
  "Амбассадоры": "tag--purple",
  "Маркетинг":   "tag--green",
  "Мобилографы": "tag--amber",
  "Программирование":  "tag--cyan",
};

function getGroup(role) {
  return roleGroups.find((g) => g.roles.includes(role))?.label ?? "Команда";
}

export default function Team() {
  return (
    <main className="team">
      <TeamHero />
      <TeamGrid />
      <TeamProcess />
      <TeamCTA />
    </main>
  );
}

function TeamHero() {
  return (
    <section className="tm-hero">
      <div className="tm-hero__bg" />
      <p className="section-tag">Наша команда</p>
      <h1 className="tm-hero__title">Люди, которые делают результат</h1>
      <p className="tm-hero__sub">
        За каждым проектом стоят живые люди с опытом, страстью и ответственностью.
        Познакомьтесь с командой СММКАДР — {team.length} специалистов, один результат.
      </p>
      <div className="tm-hero__stats">
        <div className="tm-hero__stat">
          <span>{team.length}</span>
          <p>Специалистов</p>
        </div>
        <div className="tm-hero__stat">
          <span>{roleGroups.length}</span>
          <p>Отделов</p>
        </div>
        <div className="tm-hero__stat">
          <span>50+</span>
          <p>Проектов</p>
        </div>
        <div className="tm-hero__stat">
          <span>2+</span>
          <p>Года на рынке</p>
        </div>
      </div>
    </section>
  );
}

/* ─── GRID ──────────────────────────────────────────────── */
function TeamGrid() {
  return (
    <section className="tm-grid-section">
      <div className="tm-container">
        {roleGroups.map((group) => {
          const members = team.filter((m) => group.roles.includes(m.role));
          if (!members.length) return null;
          return (
            <div key={group.label} className="tm-group">
              <div className="tm-group__header">
                <span className={`tm-group__tag ${roleColor[group.label]}`}>
                  {group.label}
                </span>
                <span className="tm-group__count">{members.length} чел.</span>
                <div className="tm-group__line" />
              </div>
              <div className="tm-group__grid">
                {members.map((m) => (
                  <MemberCard key={m.name} member={m} groupLabel={group.label} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function MemberCard({ member: m, groupLabel }) {
  const isLeader = groupLabel === "Руководство";
  return (
    <div className={`tm-card ${isLeader ? "tm-card--leader" : ""}`}>
      <div className="tm-card__img-wrap">
        <img
          src={m.img}
          alt={m.name}
          className="tm-card__img"
          onError={(e) => {
            e.target.style.display = "none";
            e.target.nextSibling.style.display = "flex";
          }}
        />
        <div className="tm-card__img-fallback" style={{ display: "none" }}>
          {m.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
        </div>
        {isLeader && <div className="tm-card__leader-badge">★</div>}
      </div>
      <div className="tm-card__info">
        <h3 className="tm-card__name">{m.name}</h3>
        <p className="tm-card__role">{m.role}</p>
      </div>
    </div>
  );
}

/* ─── PROCESS ───────────────────────────────────────────── */
function TeamProcess() {
  const items = [
    { num: "01", title: "Брифинг с клиентом",   text: "Менеджер проекта проводит детальный бриф, изучает нишу и ставит задачи команде." },
    { num: "02", title: "Контент-план",          text: "Маркетологи разрабатывают план публикаций и сценарии на месяц вперёд." },
    { num: "03", title: "Производство",          text: "Мобилограф снимает, амбассадор работает на камеру, монтажёр собирает финальный продукт." },
    { num: "04", title: "Публикация и реклама",  text: "Контент выходит по расписанию, таргетолог запускает рекламу на нужную аудиторию." },
    { num: "05", title: "Отчётность",            text: "Каждый месяц клиент получает подробный отчёт с цифрами, охватами и рекомендациями." },
  ];

  return (
    <section className="tm-process">
      <div className="tm-container">
        <div className="section-header">
          <p className="section-tag">Как мы работаем</p>
          <h2 className="section-title">Командный процесс</h2>
          <p className="section-sub">
            Чёткие роли, системный подход и прозрачная коммуникация на каждом этапе.
          </p>
        </div>
        <div className="tm-process__list">
          {items.map((item, i) => (
            <div key={item.num} className="tm-process__item">
              <div className="tm-process__left">
                <div className="tm-process__num">{item.num}</div>
                {i < items.length - 1 && <div className="tm-process__vline" />}
              </div>
              <div className="tm-process__body">
                <h3 className="tm-process__title">{item.title}</h3>
                <p className="tm-process__text">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── CTA ───────────────────────────────────────────────── */
function TeamCTA() {
  return (
    <section className="tm-cta">
      <div className="tm-cta__glow" />
      <p className="section-tag">Присоединяйтесь</p>
      <h2 className="tm-cta__title">Хотите стать частью команды?</h2>
      <p className="tm-cta__sub">
        Мы всегда рады талантливым специалистам. Если вы мобилограф,
        дизайнер, маркетолог или разработчик — напишите нам.
      </p>
      <div className="tm-cta__actions">
        <a
          href="https://wa.me/996503030018"
          target="_blank"
          rel="noreferrer"
          className="tm-cta__btn-wa"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
            <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.558 4.17 1.558 5.943L.057 23.571a.75.75 0 0 0 .915.937l5.85-1.53A11.95 11.95 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75a9.705 9.705 0 0 1-4.95-1.355l-.355-.21-3.676.963.98-3.572-.23-.368A9.715 9.715 0 0 1 2.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z"/>
          </svg>
          Написать в WhatsApp
        </a>
        <button className="tm-cta__btn-ghost">Смотреть вакансии</button>
      </div>
    </section>
  );
}