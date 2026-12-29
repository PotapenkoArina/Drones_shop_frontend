import { Outlet } from "react-router-dom";
import { Header } from "./header/Header";

export function MainLayout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
    </>
  );
}