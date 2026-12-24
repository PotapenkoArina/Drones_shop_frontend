import { useNavigate } from "react-router-dom";
import { AuthModalHeader } from "../../features/auth/ui/AuthModalHeader";
import { LoginForm } from "../../features/auth/ui/LoginForm";
import { Modal } from "../../shared/ui/Modal";

export function LoginPage() {
  const navigate = useNavigate();

  return (
    <Modal isOpen ariaLabel="Авторизація" onRequestClose={() => navigate("/")}>
      <div className="auth-card">
        <AuthModalHeader activeTab="login" onClose={() => navigate("/")} />
        <div className="auth-card__body">
          <LoginForm onSuccess={() => navigate("/")} onCancel={() => navigate("/")} />
        </div>
      </div>
    </Modal>
  );
}