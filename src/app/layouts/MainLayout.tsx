import { Outlet, useLocation } from "react-router-dom";
import { Header } from "./Header";

export function MainLayout() {
  const { pathname } = useLocation();
  const isAuthPage = pathname === "/login" || pathname === "/register";

  return (
    <>
      {!isAuthPage && <Header />}
      <main>
        <Outlet />
      </main>
    </>
  );
}