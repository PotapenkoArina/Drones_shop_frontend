import type { SerializedError } from "@reduxjs/toolkit";
import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";

export function getErrorMessage(
  error: FetchBaseQueryError | SerializedError | undefined,
): string | null {
  if (!error) return null;
  if ("status" in error) {
    if (error.status === "FETCH_ERROR") return "Не вдалося зв'язатися із сервером";
    if (error.status === 401) return "Неправильний email або пароль";
    if (error.status === 409) return "Цей email уже зайнятий";
    const data = error.data as { message?: string } | undefined;
    return data?.message ?? "Сталася помилка. Спробуйте ще раз";
  }
  return "Сталася помилка. Спробуйте ще раз";
}