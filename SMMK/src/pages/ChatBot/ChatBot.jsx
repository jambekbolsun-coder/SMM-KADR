import { useState, useRef, useEffect } from "react";
import "./ChatBot.css";

const QUICK = [
  "Какие у вас пакеты?",
  "Сколько стоит реклама?",
  "Как с вами связаться?",
  "Что такое амбассадор?",
  "Как начать работу?",
];

const BOT_ANSWERS = {
  "пакет": `У нас 4 пакета:\n\n📦 Разовые:\n• Базовый — 12 500 сом\n• Продвинутый — 15 000 сом\n\n📅 Месячные:\n• Стандарт — 65 000 сом/мес (8 видео)\n• Расширенный — 85 000 сом/мес (8 видео + дизайн + сторис)\n\nНапишите нам, подберём оптимальный!`,
  "цен": `Наши цены:\n• Базовый (разово) — 12 500 сом\n• Продвинутый (разово) — 15 000 сом\n• Стандарт (мес) — 65 000 сом\n• Расширенный (мес) — 85 000 сом\n\nПервая консультация бесплатна 🎁`,
  "реклам": `Таргетированная реклама входит в каждый пакет. Наш таргетолог настраивает рекламу в Instagram и TikTok точно на вашу аудиторию. Стоимость включена в пакет.`,
  "контакт": `Свяжитесь с нами:\n📱 WhatsApp: +996 503 030 018\n📸 Instagram: @smmkadr\n\nОтвечаем в течение часа в рабочее время (Пн–Пт, 9:00–18:00)`,
  "связат": `Напишите нам:\n📱 WhatsApp: +996 503 030 018\n📸 Instagram: @smmkadr\n\nИли оставьте заявку на сайте — мы сами перезвоним!`,
  "амбассадор": `Амбассадор — это живое лицо вашего бренда 🎤\n\nОн снимается в видео, говорит от имени компании, доносит ценности и создаёт доверие у аудитории. Входит во все пакеты.`,
  "начат": `Всё просто:\n1️⃣ Оставьте заявку на сайте или напишите в WhatsApp\n2️⃣ Мы проводим бесплатный бриф\n3️⃣ Разрабатываем стратегию\n4️⃣ Начинаем съёмки и продвижение\n\n📱 +996 503 030 018`,
  "работ": `Мы работаем полным циклом:\n📹 Съёмка → ✂️ Монтаж → 📝 Контент → 📡 Таргетинг → 📊 Аналитика\n\nОдна команда закрывает всё. Никаких фрилансеров!`,
  "видео": `В месячных пакетах — 8 видео в месяц 📹\nВ разовых — одна полноценная съёмка с монтажом.\n\nВсе видео снимает наш мобилограф + обрабатывает монтажёр.`,
  "команд": `Наша команда — 19 специалистов:\n👑 Руководство (4 чел.)\n📊 Маркетологи (3 чел.)\n🎤 Амбассадоры (5 чел.)\n📹 Мобилографы (4 чел.)\n💼 Менеджер, РОП\n💻 AI-инженер`,
  "скидк": `На данный момент действует специальное предложение — первая консультация бесплатно! 🎁\n\nНапишите нам в WhatsApp: +996 503 030 018`,
  "договор": `Да, мы работаем официально по договору 📄\nДоговор фиксирует условия, сроки и стоимость. Защищает обе стороны.`,
};

function getBotReply(text) {
  const lower = text.toLowerCase();
  for (const [key, answer] of Object.entries(BOT_ANSWERS)) {
    if (lower.includes(key)) return answer;
  }
  return `Спасибо за вопрос! 🙌\n\nДля точного ответа лучше написать нам напрямую:\n📱 WhatsApp: +996 503 030 018\n📸 Instagram: @smmkadr\n\nОтветим быстро и подробно!`;
}

export default function ChatBot({ open, onClose }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      from: "bot",
      text: "Привет! 👋 Я чат-бот СММКАДР.\n\nМогу рассказать о наших пакетах, ценах и услугах. Чем могу помочь?",
      time: now(),
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  function now() {
    return new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });
  }

  function send(text) {
    const trimmed = text.trim();
    if (!trimmed) return;
    const userMsg = { id: Date.now(), from: "user", text: trimmed, time: now() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      const reply = getBotReply(trimmed);
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, from: "bot", text: reply, time: now() },
      ]);
    }, 900 + Math.random() * 600);
  }

  function handleKey(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send(input);
    }
  }

  if (!open) return null;

  return (
    <div className="cb-overlay" onClick={onClose}>
      <div className="cb-window" onClick={(e) => e.stopPropagation()}>

        {/* Header */}
        <div className="cb-header">
          <div className="cb-header__left">
            <div className="cb-header__avatar">
              <span>С</span>
              <div className="cb-header__online" />
            </div>
            <div>
              <div className="cb-header__name">СММКАДР Бот</div>
              <div className="cb-header__status">
                {typing ? "печатает..." : "онлайн"}
              </div>
            </div>
          </div>
          <button className="cb-header__close" onClick={onClose}>✕</button>
        </div>

        {/* Messages */}
        <div className="cb-messages">
          {messages.map((msg) => (
            <div key={msg.id} className={`cb-msg cb-msg--${msg.from}`}>
              {msg.from === "bot" && (
                <div className="cb-msg__bot-avatar">С</div>
              )}
              <div className="cb-msg__bubble">
                {msg.text.split("\n").map((line, i) => (
                  <span key={i}>
                    {line}
                    {i < msg.text.split("\n").length - 1 && <br />}
                  </span>
                ))}
                <span className="cb-msg__time">{msg.time}</span>
              </div>
            </div>
          ))}

          {typing && (
            <div className="cb-msg cb-msg--bot">
              <div className="cb-msg__bot-avatar">С</div>
              <div className="cb-msg__bubble cb-msg__bubble--typing">
                <span /><span /><span />
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Quick replies */}
        <div className="cb-quick">
          {QUICK.map((q) => (
            <button key={q} className="cb-quick__btn" onClick={() => send(q)}>
              {q}
            </button>
          ))}
        </div>

        {/* Input */}
        <div className="cb-input-wrap">
          <textarea
            className="cb-input"
            placeholder="Напишите вопрос..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKey}
            rows={1}
          />
          <button
            className="cb-send"
            onClick={() => send(input)}
            disabled={!input.trim()}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </div>

      </div>
    </div>
  );
}