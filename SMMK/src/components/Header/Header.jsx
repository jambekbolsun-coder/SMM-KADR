import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import LanguageSwitcher from "../LanguageSwitcher/LanguageSwitcher.jsx";
import ApplicationModal from "../ApplicationModal/ApplicationModal.jsx";
import "./Header.css";

const navLinks = [
  { label: "Главное",      path: "/" },
  { label: "Услуги",       path: "/services" },
  { label: "О нас",        path: "/about" },
  { label: "Наша команда", path: "/team" },
  { label: "Контакты",     path: "/contacts" },
];

export default function Header({ onChatOpen }) {
  const [modalOpen, setModalOpen] = useState(false);
  const location = useLocation();

  return (
    <>
      <header className="header">
        <Link to="/" className="header__logo">СММКАДР</Link>

        <nav className="header__nav">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`header__nav-link ${location.pathname === link.path ? "active" : ""}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="header__right">
          <LanguageSwitcher />

          <button
            className="header__btn-lk"
            onClick={() => (window.location.href = "/Smm.html")}
          >
            Личный кабинет
          </button>

          <button
            className="header__btn-apply"
            onClick={() => setModalOpen(true)}
          >
            Оставить заявку
          </button>

          <button className="header__ai-badge" onClick={onChatOpen}>
            <span className="header__ai-dot" />
            ИИ чат-бот
          </button>
        </div>
      </header>

      <ApplicationModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}