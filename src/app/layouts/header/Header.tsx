import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../../entities/user/model/useAuth";
import { AuthModal } from "../../../features/auth/ui/AuthModal";
import { LogoutButton } from "../../../features/auth/ui/LogoutButton";
import { CartIcon } from "../../../shared/ui/icons/CartIcon";
import { UserIcon } from "../../../shared/ui/icons/UserIcon";
import styles from "./Header.module.css";

interface HeaderProps {
  variant?: "default" | "hero";
  children?: ReactNode;
}

export function Header({ variant = "default", children }: HeaderProps) {
  const { user } = useAuth();
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const userRef = useRef<HTMLDivElement>(null);

  // Меню закривається по кліку поза ним або по Escape
  useEffect(() => {
    if (!isMenuOpen) return;

    const onMouseDown = (event: MouseEvent) => {
      if (!userRef.current?.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };

    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isMenuOpen]);

  // Після виходу меню закривається
  useEffect(() => {
    if (!user) setIsMenuOpen(false);
  }, [user]);

  const handleUserClick = () => {
    if (user) {
      setIsMenuOpen((open) => !open);
    } else {
      setIsAuthOpen(true);
    }
  };

  return (
    <header className={styles.header} data-variant={variant}>
      <div className={styles.bar}>
        <nav className={styles.nav} aria-label="Головна навігація">
          <Link to="/" className={styles.link}>Каталог</Link>
          <a href="#about" className={styles.link}>Про нас</a>
          <a href="#contacts" className={styles.link}>Контакти</a>
        </nav>

        <Link to="/" className={styles.logo} aria-label="Drones — на головну">
          <img src="/DRONES.svg" width={108} height={20} alt="Drones" />
        </Link>

        <div className={styles.actions}>
          <button type="button" className={styles.icon} aria-label="Кошик">
            <CartIcon />
          </button>

          <div className={styles.user} ref={userRef}>
            <button
              type="button"
              className={styles.icon}
              aria-label={user ? "Профіль" : "Увійти або зареєструватися"}
              onClick={handleUserClick}
            >
              <UserIcon />
            </button>

            {user && isMenuOpen && (
              <div className={styles.menu}>
                <span className={styles.name}>{user.name ?? user.email}</span>
                <LogoutButton />
              </div>
            )}
          </div>
        </div>
      </div>

      {children}

      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </header>
  );
}