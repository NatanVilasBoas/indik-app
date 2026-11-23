import { env } from "@/config/env";
import { AuthActions } from "@/store/slices/auth";
import { AuthState } from "@/store/types";
import {
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";
import { ApiResponse, AuthTokens } from "./types";

type StateWithAuth = { auth: AuthState };

const REFRESH_URL = "/auth/refresh";
const PUBLIC_URLS = ["/auth/signin", REFRESH_URL];

const rawBaseQuery = fetchBaseQuery({
  baseUrl: env.apiUrl,
  timeout: 15000,
  prepareHeaders: (headers, { getState }) => {
    const { accessToken } = (getState() as StateWithAuth).auth;

    if (accessToken) {
      headers.set("Authorization", `Bearer ${accessToken}`);
    }

    return headers;
  },
});

const getUrl = (args: string | FetchArgs) =>
  typeof args === "string" ? args : args.url;

/**
 * Compartilha a mesma requisição de refresh entre chamadas simultâneas
 * que receberem 401, evitando múltiplos refresh em paralelo.
 */
let refreshPromise: Promise<AuthTokens | null> | null = null;

const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await rawBaseQuery(args, api, extraOptions);

  const shouldTryRefresh =
    result.error?.status === 401 && !PUBLIC_URLS.includes(getUrl(args));

  if (!shouldTryRefresh) return result;

  const { refreshToken } = (api.getState() as StateWithAuth).auth;

  if (!refreshToken) {
    api.dispatch(AuthActions.logout());
    return result;
  }

  if (!refreshPromise) {
    refreshPromise = (async () => {
      const refreshResult = await rawBaseQuery(
        { url: REFRESH_URL, method: "POST", body: { refreshToken } },
        api,
        extraOptions,
      );

      if (!refreshResult.data) return null;

      return (refreshResult.data as ApiResponse<AuthTokens>).data;
    })().finally(() => {
      refreshPromise = null;
    });
  }

  const tokens = await refreshPromise;

  if (!tokens) {
    api.dispatch(AuthActions.logout());
    return result;
  }

  api.dispatch(AuthActions.setCredentials(tokens));
  result = await rawBaseQuery(args, api, extraOptions);

  return result;
};

export const api = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["User"],
  endpoints: () => ({}),
});
