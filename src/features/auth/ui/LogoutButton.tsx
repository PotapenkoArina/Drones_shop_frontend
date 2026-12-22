import { useLogoutMutation } from "../api/authApi";

export function LogoutButton() {
  const [logout, { isLoading }] = useLogoutMutation();

  return (
    <button type="button" onClick={() => logout()} disabled={isLoading}>
      Вийти
    </button>
  );
}