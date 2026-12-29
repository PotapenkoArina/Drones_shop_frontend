import type { SerializedError } from "@reduxjs/toolkit";
import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { useState } from "react";
import { getErrorMessage } from "../../../shared/api/getErrorMessage";
import {
  useResendVerificationMutation,
  useVerifyEmailMutation,
} from "../api/authApi";
import { VerificationCodeInput } from "./VerificationCodeInput";

export function CheckEmailView({
  email,
  onVerified,
}: {
  email: string;
  onVerified: () => void;
}) {
  const [code, setCode] = useState("");
  const [resendMessage, setResendMessage] = useState<{
    text: string;
    isError: boolean;
  } | null>(null);
  const [verifyEmail, { isLoading, error, reset }] = useVerifyEmailMutation();
  const [resendVerification, { isLoading: isResending }] =
    useResendVerificationMutation();

  const submit = async (rawCode: string) => {
    const clean = rawCode.replace(/\s/g, "");
    if (isLoading || clean.length !== 6) return;
    try {
      await verifyEmail({ email, code: clean }).unwrap();
      onVerified();
    } catch {
      // помилка показується нижче через error
    }
  };

  const handleChange = (value: string) => {
    setCode(value);
    setResendMessage(null);
    if (error) reset();
    if (value.replace(/\s/g, "").length === 6) void submit(value);
  };

  const handleResend = async () => {
    setResendMessage(null);
    try {
      await resendVerification({ email }).unwrap();
      setCode("");
      reset();
      setResendMessage({
        text: "Новий лист надіслано на вашу пошту",
        isError: false,
      });
    } catch (e) {
      setResendMessage({
        text:
          getErrorMessage(e as FetchBaseQueryError | SerializedError) ??
          "Сталася помилка. Спробуйте ще раз",
        isError: true,
      });
    }
  };

  return (
    <form
      className="auth-form"
      onSubmit={(event) => {
        event.preventDefault();
        void submit(code);
      }}
    >
      <VerificationCodeInput
        value={code}
        onChange={handleChange}
        disabled={isLoading}
      />

      {error && (
        <p className="auth-card__message auth-card__message--error" role="alert">
          {getErrorMessage(error)}
        </p>
      )}
      {resendMessage && (
        <p
          className={`auth-card__message${resendMessage.isError ? " auth-card__message--error" : ""}`}
          role={resendMessage.isError ? "alert" : "status"}
        >
          {resendMessage.text}
        </p>
      )}

      <button
        className="auth-primary-btn auth-primary-btn--compact"
        type="submit"
        disabled={isLoading}
      >
        {isLoading ? (
          <span className="auth-spinner" aria-label="Завантаження" />
        ) : (
          "Підтвердити"
        )}
      </button>

      <button
        className="auth-card__link-btn"
        type="button"
        onClick={handleResend}
        disabled={isResending || isLoading}
      >
        {isResending ? "Надсилаємо..." : "Надіслати ще раз"}
      </button>

      <p className="auth-card__note">Код і посилання дійсні 30 хвилин.</p>
    </form>
  );
}