import { useState } from "react";
import { useAuth } from "../../entities/user/model/useAuth";
import { AuthModal } from "../../features/auth/ui/AuthModal";
import { LogoutButton } from "../../features/auth/ui/LogoutButton";

type AuthTab = "login" | "register";

export function CatalogPage() {
  const { user } = useAuth();
  // null = модалка закрыта, иначе открыта на этой вкладке
  const [authTab, setAuthTab] = useState<AuthTab | null>(null);

  return (
    <section>
      <h1>Drones</h1>

      <LogoutButton />

      {!user && (
        <div className="auth-buttons">
          <button type="button" onClick={() => setAuthTab("login")}>
            Увійти
          </button>
          <button type="button" onClick={() => setAuthTab("register")}>
            Реєстрація
          </button>
        </div>
      )}

      <AuthModal
        key={authTab ?? "closed"}
        isOpen={authTab !== null}
        initialTab={authTab ?? "login"}
        onClose={() => setAuthTab(null)}
      />
    </section>
  );
}