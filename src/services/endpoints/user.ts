import { env } from "@/config/env";
import { AuthActions } from "@/store/slices/auth";
import { api } from "../api";
import { mockGetProfile } from "../mocks/auth";
import { ApiResponse, CreateUserRequest, User } from "../types";

export const userApi = api.injectEndpoints({
  endpoints: (builder) => ({
    createUser: builder.mutation<User, CreateUserRequest>({
      query: (body) => ({
        url: "/user",
        method: "POST",
        body,
      }),
      transformResponse: (response: ApiResponse<User>) => response.data,
    }),
    getProfile: builder.query<User, void>({
      ...(env.mockAuth
        ? { queryFn: mockGetProfile }
        : {
            query: () => "/user/profile",
            transformResponse: (response: ApiResponse<User>) => response.data,
          }),
      providesTags: ["User"],
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(AuthActions.setUser(data));
        } catch {
          // O erro é tratado por quem disparou a query.
        }
      },
    }),
  }),
});

export const {
  useCreateUserMutation,
  useGetProfileQuery,
  useLazyGetProfileQuery,
} = userApi;
