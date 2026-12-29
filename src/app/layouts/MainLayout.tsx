import { Outlet, useLocation } from "react-router-dom";
import { HeroContent } from "../../pages/home/ui/HeroContent";
import { Footer } from "./footer/Footer";
import { Header } from "./header/Header";

// Тут показуємо головну: модалки входу й реєстрації відкриваються поверх неї
const HOME_PATHS = ["/", "/login", "/register", "/verify-email"];

export function MainLayout() {
  const { pathname } = useLocation();
  const isHome = HOME_PATHS.includes(pathname);

  return (
    <>
      {isHome ? (
        <Header variant="hero">
          <HeroContent />
        </Header>
      ) : (
        <Header />
      )}
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}