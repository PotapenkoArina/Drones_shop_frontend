import type { User } from "../../../entities/user/model/types";
import { baseApi } from "../../../shared/api/baseApi";

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest extends LoginRequest {
  name: string;
}

export interface VerifyEmailRequest {
  email: string;
  code: string;
}

interface MessageResponse {
  message: string;
}

export const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    registerUser: build.mutation<MessageResponse, RegisterRequest>({
      query: (body) => ({ url: "/auth/register", method: "POST", body }),
    }),
    verifyEmail: build.mutation<{ user: User }, VerifyEmailRequest>({
      query: (body) => ({ url: "/auth/verify-email", method: "POST", body }),
      invalidatesTags: ["User"],
    }),
    resendVerification: build.mutation<MessageResponse, { email: string }>({
      query: (body) => ({ url: "/auth/resend-verification", method: "POST", body }),
    }),
    login: build.mutation<{ user: User }, LoginRequest>({
      query: (body) => ({ url: "/auth/login", method: "POST", body }),
      // після входу дані користувача оновлюються, Header змінюється одразу
      invalidatesTags: ["User"],
    }),
    logout: build.mutation<MessageResponse, void>({
      query: () => ({ url: "/auth/logout", method: "POST" }),
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          await queryFulfilled;
          // після виходу очищаємо весь кеш, Header одразу оновлюється
          dispatch(baseApi.util.resetApiState());
        } catch {
          // помилку виходу обробляти не потрібно
        }
      },
    }),
  }),
});

export const {
  useRegisterUserMutation,
  useVerifyEmailMutation,
  useResendVerificationMutation,
  useLoginMutation,
  useLogoutMutation,
} = authApi;