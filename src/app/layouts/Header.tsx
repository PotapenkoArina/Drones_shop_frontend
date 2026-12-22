import { Link } from "react-router-dom";
import { useAuth } from "../../entities/user/model/useAuth";
import { LogoutButton } from "../../features/auth/ui/LogoutButton";

export function Header() {
  const { user, isLoading } = useAuth();

  return (
    <header className="header">
      <Link to="/" className="header__logo">
        Drones
      </Link>
      <nav className="header__nav">
        {isLoading && null}
        {!isLoading && user && (
          <>
            <span>{user.name ?? user.email}</span>
            <LogoutButton />
          </>
        )}
        {!isLoading && !user && (
          <>
            <Link to="/login">Увійти</Link>
            <Link to="/register">Реєстрація</Link>
          </>
        )}
      </nav>
    </header>
  );
}