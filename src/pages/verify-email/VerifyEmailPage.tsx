import { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { AuthModalHeader } from "../../features/auth/ui/AuthModalHeader";
import { useVerifyEmailMutation } from "../../features/auth/api/authApi";
import { Modal } from "../../shared/ui/Modal";

type VerificationStatus = "loading" | "success" | "error";

export function VerifyEmailPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const [verifyEmail] = useVerifyEmailMutation();
  const [status, setStatus] = useState<VerificationStatus>(
    token ? "loading" : "error",
  );
  const attemptedToken = useRef<string | null>(null);

  useEffect(() => {
    if (!token || attemptedToken.current === token) return;
    attemptedToken.current = token;
    setStatus("loading");
    verifyEmail({ token })
      .unwrap()
      .then(() => setStatus("success"))
      .catch(() => setStatus("error"));
  }, [token, verifyEmail]);

  return (
    <Modal
      isOpen
      ariaLabel="Підтвердження електронної пошти"
      onRequestClose={() => navigate("/")}
    >
      <div className="auth-card">
        <AuthModalHeader activeTab="register" onClose={() => navigate("/")} />
        <div className="auth-card__body">
          <section className="auth-status" aria-live="polite">
            {status === "loading" && (
              <>
                <span className="auth-spinner" aria-label="Завантаження" />
                <p>Підтверджуємо вашу електронну пошту...</p>
              </>
            )}
            {status === "success" && (
              <>
                <h2>Акаунт успішно створено!</h2>
                <button
                  className="auth-status__button"
                  type="button"
                  onClick={() => navigate("/login")}
                >
                  Перейти до авторизації
                </button>
              </>
            )}
            {status === "error" && (
              <>
                <h2>Не вдалося підтвердити email</h2>
                <p>Посилання недійсне або застаріле. Запросіть новий лист.</p>
                <button
                  className="auth-status__button"
                  type="button"
                  onClick={() => navigate("/register")}
                >
                  До реєстрації
                </button>
              </>
            )}
          </section>
        </div>
      </div>
    </Modal>
  );
}
