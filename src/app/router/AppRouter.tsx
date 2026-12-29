import { Route, Routes } from "react-router-dom";
import { HomePage } from "../../pages/home/HomePage";
import { LoginPage } from "../../pages/login/LoginPage";
import { RegisterPage } from "../../pages/register/RegisterPage";
import { VerifyEmailPage } from "../../pages/verify-email/VerifyEmailPage";
import { MainLayout } from "../layouts/MainLayout";

export function AppRouter() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route
          path="login"
          element={
            <>
              <HomePage />
              <LoginPage />
            </>
          }
        />
        <Route
          path="register"
          element={
            <>
              <HomePage />
              <RegisterPage />
            </>
          }
        />
        <Route
          path="verify-email"
          element={
            <>
              <HomePage />
              <VerifyEmailPage />
            </>
          }
        />
      </Route>
    </Routes>
  );
}