import { Link } from "react-router-dom";

export function AuthModalHeader({
  activeTab,
  onClose,
}: {
  activeTab: "login" | "register";
  onClose: () => void;
}) {
  return (
    <header className="auth-card__header">
      <h1>
        {activeTab === "login" ? (
          <span className="auth-card__active-tab">Авторизація</span>
        ) : (
          <Link className="auth-card__inactive-tab" to="/login">
            Авторизація
          </Link>
        )}
        <span className="auth-card__separator"> / </span>
        {activeTab === "register" ? (
          <span className="auth-card__active-tab">Реєстрація</span>
        ) : (
          <Link className="auth-card__inactive-tab" to="/register">
            Реєстрація
          </Link>
        )}
      </h1>
      <button
        className="auth-card__close"
        type="button"
        aria-label="Закрити"
        onClick={onClose}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m6 6 12 12M18 6 6 18" />
        </svg>
      </button>
    </header>
  );
}
