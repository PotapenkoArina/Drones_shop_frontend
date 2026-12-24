import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { getErrorMessage } from "../../../shared/api/getErrorMessage";
import { useLoginMutation } from "../api/authApi";

const loginSchema = z.object({
  email: z.string().min(1, "Введіть email").email("Некоректний email"),
  password: z.string().min(1, "Введіть пароль"),
});

type LoginValues = z.infer<typeof loginSchema>;

export function LoginForm({
  onSuccess,
  onCancel,
}: {
  onSuccess?: () => void;
  onCancel?: () => void;
}) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [login, { isLoading, error }] = useLoginMutation();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (values: LoginValues) => {
    if (isLoading) return;
    try {
      await login(values).unwrap();
      onSuccess?.();
    } catch {
      // помилку показуємо нижче через error
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <label>
        Email
        <input
          type="email"
          placeholder="Введіть email"
          autoComplete="email"
          aria-invalid={Boolean(errors.email)}
          {...register("email")}
        />
        {errors.email && <span role="alert">{errors.email.message}</span>}
      </label>

      <label>
        Пароль
        <span className="auth-form__password">
          <input
            type={isPasswordVisible ? "text" : "password"}
            placeholder="Введіть пароль"
            autoComplete="current-password"
            aria-invalid={Boolean(errors.password)}
            {...register("password")}
          />
          <button
            className="auth-form__password-toggle"
            type="button"
            aria-label={isPasswordVisible ? "Приховати пароль" : "Показати пароль"}
            aria-pressed={isPasswordVisible}
            onClick={() => setIsPasswordVisible((visible) => !visible)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M2.5 12s3.2-6 9.5-6 9.5 6 9.5 6-3.2 6-9.5 6-9.5-6-9.5-6Z" />
              <circle cx="12" cy="12" r="2.5" />
              {!isPasswordVisible && <path d="m4 20 16-16" />}
            </svg>
          </button>
        </span>
        {errors.password && <span role="alert">{errors.password.message}</span>}
      </label>

      <button className="auth-form__forgot" type="button">
        Забули пароль?
      </button>

      {error && <p role="alert">{getErrorMessage(error)}</p>}

      <div className="auth-form__actions">
        <button
          className="auth-form__cancel"
          type="button"
          onClick={onCancel}
          disabled={isLoading}
        >
          <img src="/cancel.svg" alt="Скасувати" />
        </button>
        <button
          className="auth-form__submit"
          type="submit"
          disabled={isLoading}
          aria-label={isLoading ? "Зачекайте..." : "Увійти"}
        >
          {isLoading ? (
            <span className="auth-spinner" aria-label="Завантаження" />
          ) : (
            <img src="/Log_in.svg" alt="" />
          )}
        </button>
      </div>
    </form>
  );
}