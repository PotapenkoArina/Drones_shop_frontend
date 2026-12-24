import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { useAuth } from "../../entities/user/model/useAuth";
import { openAuthModal } from "../../features/auth/model/authModalSlice";
import { LogoutButton } from "../../features/auth/ui/LogoutButton";
import "./Header.css";

// Пока корзины нет, число-заглушка. Потом заменим на данные из стора.
const cartCount = 1;

export function Header() {
  const dispatch = useDispatch();
  const { user } = useAuth();

  return (
    <header className="site-header">
      <nav className="site-header__nav" aria-label="Головна навігація">
        <Link to="/" className="site-header__link">
          Каталог
        </Link>
        <a href="#about" className="site-header__link">
          Про нас
        </a>
        <a href="#contacts" className="site-header__link">
          Контакти
        </a>
      </nav>

      <Link to="/" className="site-header__logo" aria-label="Drones — на головну">
        <img src="/DRONES.svg" width={108} height={21} alt="Drones" />
      </Link>

      <div className="site-header__actions">
        <button type="button" className="site-header__icon-btn" aria-label="Кошик">
          <img src="/cart.svg" width={24} height={24} alt="" />
          {cartCount > 0 && <span className="site-header__badge">{cartCount}</span>}
        </button>

        {user ? (
          <>
            <span className="site-header__name">{user.name ?? user.email}</span>
            <LogoutButton />
          </>
        ) : (
          <button
            type="button"
            className="site-header__icon-btn"
            aria-label="Увійти або зареєструватися"
            onClick={() => dispatch(openAuthModal())}
          >
            <img src="/user.svg" width={24} height={24} alt="" />
          </button>
        )}
      </div>
    </header>
  );
}