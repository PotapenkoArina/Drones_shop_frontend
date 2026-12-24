import { Mutex } from "async-mutex";
import {
  createApi,
  fetchBaseQuery,
  type BaseQueryFn,
  type FetchArgs,
  type FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";

const rawBaseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_API_URL ?? "/api",
  credentials: "include",
});
const refreshMutex = new Mutex();
let refreshGeneration = 0;
let sessionExpired = false;

export function markSessionExpired() {
  sessionExpired = true;
}

const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  const generationAtRequest = refreshGeneration;
  const result = await rawBaseQuery(args, api, extraOptions);
  const url = typeof args === "string" ? args : args.url;

  if (url === "/auth/login" && !result.error) {
    sessionExpired = false;
  }

  const shouldRefresh =
    result.error?.status === 401 &&
    !url.startsWith("/auth/login") &&
    !url.startsWith("/auth/register") &&
    !url.startsWith("/auth/verify-email") &&
    !url.startsWith("/auth/refresh");

  if (!shouldRefresh) return result;

  const release = await refreshMutex.acquire();
  try {
    if (sessionExpired) return result;

    if (refreshGeneration !== generationAtRequest) {
      return rawBaseQuery(args, api, extraOptions);
    }

    const refreshResult = await rawBaseQuery(
      { url: "/auth/refresh", method: "POST" },
      api,
      extraOptions,
    );

    if (refreshResult.error) {
      sessionExpired = true;
      api.dispatch(baseApi.util.resetApiState());
      return result;
    }

    refreshGeneration += 1;
    return rawBaseQuery(args, api, extraOptions);
  } finally {
    release();
  }
};

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["Product", "User"],
  endpoints: () => ({}),
});