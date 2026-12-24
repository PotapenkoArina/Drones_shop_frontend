import { useLogoutMutation } from "../api/authApi";
import { getErrorMessage } from "../../../shared/api/getErrorMessage";

export function LogoutButton() {
  const [logout, { isLoading, error }] = useLogoutMutation();

  return (
    <>
      <button type="button" onClick={() => logout()} disabled={isLoading}>
        {isLoading ? "Зачекайте..." : "Вийти"}
      </button>
      {error && <span role="alert">{getErrorMessage(error)}</span>}
    </>
  );
}