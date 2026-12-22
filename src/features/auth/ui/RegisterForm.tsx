export function RegisterForm() {
  return (
    <form className="auth-form">
      <label>
        Ім&apos;я
        <input type="text" name="name" autoComplete="name" />
      </label>
      <label>
        Email
        <input type="email" name="email" autoComplete="email" />
      </label>
      <label>
        Пароль
        <input type="password" name="password" autoComplete="new-password" />
      </label>
      <button type="submit">Створити акаунт</button>
    </form>
  );
}