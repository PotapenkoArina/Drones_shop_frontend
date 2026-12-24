import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useVerifyEmailMutation } from "../../features/auth/api/authApi";
import { AuthModalHeader } from "../../features/auth/ui/AuthModalHeader";
import { RegisterForm } from "../../features/auth/ui/RegisterForm";
import { VerificationCodeInput } from "../../features/auth/ui/VerificationCodeInput";
import { getErrorMessage } from "../../shared/api/getErrorMessage";
import { Modal } from "../../shared/ui/Modal";

export function RegisterPage() {
  const navigate = useNavigate();
  const [registeredEmail, setRegisteredEmail] = useState<string | null>(null);
  const [verifyEmail, { isLoading: isVerifying, error: verificationError }] =
    useVerifyEmailMutation();
  const [verificationCode, setVerificationCode] = useState("");
  const [isVerified, setIsVerified] = useState(false);
  const isVerificationCodeComplete = /^\d{6}$/.test(verificationCode);

  const handleVerify = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!registeredEmail || !isVerificationCodeComplete || isVerifying) return;
    try {
      await verifyEmail({
        email: registeredEmail,
        code: verificationCode,
      }).unwrap();
      setIsVerified(true);
    } catch {
      // The mutation error is displayed next to the code fields.
    }
  };

  return (
    <Modal isOpen ariaLabel="Реєстрація" onRequestClose={() => navigate("/")}>
      <div className="auth-card">
        <AuthModalHeader activeTab="register" onClose={() => navigate("/")} />
        <div className="auth-card__body">
          {registeredEmail ? (
            isVerified ? (
              <section className="auth-status" aria-live="polite">
                <h2>Акаунт успішно створено!</h2>
                <button
                  className="auth-status__button"
                  type="button"
                  onClick={() => navigate("/login")}
                >
                  Перейти до авторизації
                </button>
              </section>
            ) : (
              <section className="auth-status" aria-live="polite">
                <h2>Перевірте пошту</h2>
                <p>Ми надіслали лист із кодом підтвердження на:</p>
                <p className="auth-status__email">{registeredEmail}</p>
                <p>Посилання дійсне протягом 30 хвилин.</p>
                <form className="verification-form" onSubmit={handleVerify}>
                  <VerificationCodeInput
                    value={verificationCode}
                    onChange={setVerificationCode}
                    disabled={isVerifying}
                  />
                  {verificationError && (
                    <p role="alert">{getErrorMessage(verificationError)}</p>
                  )}
                  <button
                    className="auth-status__button"
                    type="submit"
                    disabled={!isVerificationCodeComplete || isVerifying}
                  >
                    {isVerifying ? (
                      <span className="auth-spinner" aria-label="Завантаження" />
                    ) : (
                      "Підтвердити"
                    )}
                  </button>
                </form>
              </section>
            )
          ) : (
            <RegisterForm
              onRegistered={setRegisteredEmail}
              onCancel={() => navigate("/")}
            />
          )}
        </div>
      </div>
    </Modal>
  );
}