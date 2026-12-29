import { Link } from "react-router-dom";

type Tab = "login" | "register";

export function AuthModalHeader({
  activeTab,
  title,
  onTabChange,
  onClose,
}: {
  activeTab?: Tab;
  title?: string;
  onTabChange?: (tab: Tab) => void;
  onClose: () => void;
}) {
  const renderTab = (tab: Tab, label: string, to: string) => {
    if (activeTab === tab) {
      return <span className="auth-card__active-tab">{label}</span>;
    }
    if (onTabChange) {
      return (
        <button
          type="button"
          className="auth-card__inactive-tab auth-card__tab-btn"
          onClick={() => onTabChange(tab)}
        >
          {label}
        </button>
      );
    }
    return (
      <Link className="auth-card__inactive-tab" to={to}>
        {label}
      </Link>
    );
  };

  return (
    <header className="auth-card__header">
      <h1>
        {title ? (
          <span className="auth-card__active-tab">{title}</span>
        ) : (
          <>
            {renderTab("login", "Авторизація", "/login")}
            <span className="auth-card__separator"> / </span>
            {renderTab("register", "Реєстрація", "/register")}
          </>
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