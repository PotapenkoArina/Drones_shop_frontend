import { Route, Routes } from "react-router-dom";
import { CatalogPage } from "../../pages/catalog/CatalogPage";
import { LoginPage } from "../../pages/login/LoginPage";
import { RegisterPage } from "../../pages/register/RegisterPage";
import { VerifyEmailPage } from "../../pages/verify-email/VerifyEmailPage";
import { MainLayout } from "../layouts/MainLayout";

export function AppRouter() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<CatalogPage />} />
        <Route
          path="login"
          element={
            <>
              <CatalogPage />
              <LoginPage />
            </>
          }
        />
        <Route
          path="register"
          element={
            <>
              <CatalogPage />
              <RegisterPage />
            </>
          }
        />
        <Route
          path="verify-email"
          element={
            <>
              <CatalogPage />
              <VerifyEmailPage />
            </>
          }
        />
      </Route>
    </Routes>
  );
}