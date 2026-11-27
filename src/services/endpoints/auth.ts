import { env } from "@/config/env";
import { AuthActions } from "@/store/slices/auth";
import { api } from "../api";
import { mockSignIn } from "../mocks/auth";
import { ApiResponse, AuthTokens, SignInRequest } from "../types";

export const authApi = api.injectEndpoints({
  endpoints: (builder) => ({
    signIn: builder.mutation<AuthTokens, SignInRequest>({
      ...(env.mockAuth
        ? { queryFn: mockSignIn }
        : {
            query: (body: SignInRequest) => ({
              url: "/auth/signin",
              method: "POST",
              body,
            }),
            transformResponse: (response: ApiResponse<AuthTokens>) =>
              response.data,
          }),
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(AuthActions.setCredentials(data));
        } catch {
          // O erro é tratado por quem disparou a mutation.
        }
      },
    }),
  }),
});

export const { useSignInMutation } = authApi;
