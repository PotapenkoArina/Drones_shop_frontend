import { useState } from "react";
import { Modal } from "../../../shared/ui/Modal";
import { AuthModalHeader } from "./AuthModalHeader";
import { CheckEmailView } from "./CheckEmailView";
import { LoginForm } from "./LoginForm";
import { RegisterForm } from "./RegisterForm";

type Tab = "login" | "register";
type Step = "form" | "verify" | "created";

export function AuthModal({
  isOpen,
  onClose,
  initialTab = "login",
}: {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: Tab;
}) {
  const [tab, setTab] = useState<Tab>(initialTab);
  const [step, setStep] = useState<Step>("form");
  const [email, setEmail] = useState("");

  const close = () => {
    onClose();
    setTab("login");
    setStep("form");
    setEmail("");
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={close}
      ariaLabel="Авторизація та реєстрація"
    >
      <div className="auth-card">
        {step === "form" && (
          <>
            <AuthModalHeader
              activeTab={tab}
              onTabChange={setTab}
              onClose={close}
            />
            <div className="auth-card__body">
              {tab === "login" ? (
                <LoginForm onSuccess={close} onCancel={close} />
              ) : (
                <RegisterForm
                  onRegistered={(registeredEmail) => {
                    setEmail(registeredEmail);
                    setStep("verify");
                  }}
                  onCancel={close}
                />
              )}
            </div>
          </>
        )}

        {step === "verify" && (
          <>
            <AuthModalHeader title="Перевірте пошту" onClose={close} />
            <div className="auth-card__body">
              <CheckEmailView
                email={email}
                onVerified={() => setStep("created")}
              />
            </div>
          </>
        )}

        {step === "created" && (
          <>
            <AuthModalHeader title="Реєстрація" onClose={close} />
            <div className="auth-card__body">
              <p className="auth-card__text">Акаунт успішно створено!</p>
              <button
                className="auth-primary-btn"
                type="button"
                onClick={close}
              >
                Перейти на сайт
              </button>
            </div>
          </>
        )}
      </div>
    </Modal>
  );
}