import { baseApi } from "../../../shared/api/baseApi";
import type { User } from "../model/types";

export const userApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    // GET /auth/me: поточний користувач.
    // providesTags у вигляді функції працює і при помилці 401,
    // тому після входу запит автоматично виконається ще раз.
    getMe: build.query<User, void>({
      query: () => "/auth/me",
      providesTags: () => ["User"],
    }),
  }),
});

export const { useGetMeQuery } = userApi;