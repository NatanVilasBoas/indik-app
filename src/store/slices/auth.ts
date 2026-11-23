import { AuthTokens, User } from "@/services/types";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { AuthState } from "../types";

const initialState: AuthState = {
  accessToken: null,
  refreshToken: null,
  user: null,
};

export const AuthSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, { payload }: PayloadAction<AuthTokens>) => {
      state.accessToken = payload.accessToken;
      state.refreshToken = payload.refreshToken;
    },
    setUser: (state, { payload }: PayloadAction<User>) => {
      state.user = payload;
    },
    logout: () => initialState,
  },
});

export const AuthActions = AuthSlice.actions;
