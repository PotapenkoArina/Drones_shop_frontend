import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { getErrorMessage } from "../../../shared/api/getErrorMessage";
import { useRegisterUserMutation } from "../api/authApi";

const registerSchema = z
  .object({
    name: z.string().trim().min(1, "Введіть ім’я").max(100, "Ім’я задовге"),
    email: z.string().trim().min(1, "Введіть email").email("Некоректний email"),
    password: z.string().min(8, "Пароль має містити щонайменше 8 символів"),
    confirmPassword: z.string().min(1, "Підтвердіть пароль"),
  })
  .refine((values) => values.password === values.confirmPassword, {
    path: ["confirmPassword"],
    message: "Паролі не збігаються",
  });

type RegisterValues = z.infer<typeof registerSchema>;

export function RegisterForm({
  onRegistered,
  onCancel,
}: {
  onRegistered: (email: string) => void;
  onCancel: () => void;
}) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [registerUser, { isLoading, error }] = useRegisterUserMutation();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterValues>({ resolver: zodResolver(registerSchema) });

  const onSubmit = async (values: RegisterValues) => {
    if (isLoading) return;
    try {
      await registerUser({
        name: values.name,
        email: values.email,
        password: values.password,
      }).unwrap();
      onRegistered(values.email);
    } catch {
      // The mutation error is displayed below the fields.
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <label>
        Ім&apos;я
        <input
          type="text"
          autoComplete="name"
          placeholder="Введіть ім’я"
          aria-invalid={Boolean(errors.name)}
          {...register("name")}
        />
        {errors.name && <span role="alert">{errors.name.message}</span>}
      </label>
      <label>
        Email
        <input
          type="email"
          autoComplete="email"
          placeholder="Введіть email"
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
            autoComplete="new-password"
            placeholder="Введіть пароль"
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
      <label>
        Підтвердження пароля
        <input
          type={isPasswordVisible ? "text" : "password"}
          autoComplete="new-password"
          placeholder="Повторіть пароль"
          aria-invalid={Boolean(errors.confirmPassword)}
          {...register("confirmPassword")}
        />
        {errors.confirmPassword && (
          <span role="alert">{errors.confirmPassword.message}</span>
        )}
      </label>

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
          className="auth-form__register-submit"
          type="submit"
          disabled={isLoading}
          aria-label={isLoading ? "Зачекайте..." : "Створити акаунт"}
        >
          {isLoading ? (
            <span className="auth-spinner" aria-label="Завантаження" />
          ) : (
            <img src="/register.svg" alt="" />
          )}
        </button>
      </div>
    </form>
  );
}