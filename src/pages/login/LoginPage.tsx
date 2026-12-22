import { Link, useNavigate } from "react-router-dom";
import { LoginForm } from "../../features/auth/ui/LoginForm";

export function LoginPage() {
  const navigate = useNavigate();

  return (
    <section className="auth-page">
      <div className="auth-card">
        <header className="auth-card__header">
          <h1>
            <span className="auth-card__active-tab">Авторизація</span>
            <span className="auth-card__separator"> / </span>
            <Link className="auth-card__inactive-tab" to="/register">
              Реєстрація
            </Link>
          </h1>
          <button
            className="auth-card__close"
            type="button"
            aria-label="Закрити"
            onClick={() => navigate("/")}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
        </header>
        <div className="auth-card__body">
          <LoginForm onSuccess={() => navigate("/")} onCancel={() => navigate("/")} />
        </div>
      </div>
    </section>
  );
}