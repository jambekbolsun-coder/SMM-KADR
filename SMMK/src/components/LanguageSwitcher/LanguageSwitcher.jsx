import { useState, useRef, useEffect } from "react";
import "./LanguageSwitcher.css";

const LANGUAGES = [
  { code: "RU", label: "Русский",   flag: "🇷🇺" },
  { code: "KG", label: "Кыргызча", flag: "🇰🇬" },
  { code: "EN", label: "English",   flag: "🇬🇧" },
  { code: "DE", label: "Deutsch",   flag: "🇩🇪" },
];

export default function LanguageSwitcher() {
  const [active, setActive] = useState("RU");
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  function select(code) {
    setActive(code);
    setOpen(false);
  }

  const current = LANGUAGES.find((l) => l.code === active);

  return (
    <div className="ls-wrap" ref={ref}>
      <button
        className={`ls-trigger ${open ? "ls-trigger--open" : ""}`}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="ls-flag">{current.flag}</span>
        <span className="ls-code">{current.code}</span>
        <svg
          className={`ls-chevron ${open ? "ls-chevron--up" : ""}`}
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {open && (
        <div className="ls-dropdown">
          <p className="ls-dropdown__label">Выберите язык</p>
          {LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              className={`ls-option ${active === lang.code ? "ls-option--active" : ""}`}
              onClick={() => select(lang.code)}
            >
              <span className="ls-flag">{lang.flag}</span>
              <span className="ls-option__label">{lang.label}</span>
              <span className="ls-option__code">{lang.code}</span>
              {active === lang.code && <span className="ls-option__check">✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}