import { useGetMeQuery } from "../api/userApi";

export function useAuth() {
  const { data: user, isLoading } = useGetMeQuery();
  return { user, isAuthenticated: Boolean(user), isLoading };
}