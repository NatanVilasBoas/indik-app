import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { PreferencesState } from "../types";
import { AuthActions } from "./auth";

const initialState: PreferencesState = {
  drinks: [],
  freeTime: [],
  music: [],
  foods: [],
};

/**
 * Gostos do usuário, pelos `value` das opções.
 * TODO: carregar da API. Hoje ficam só em memória e somem ao fechar o app.
 */
export const PreferencesSlice = createSlice({
  name: "preferences",
  initialState,
  reducers: {
    setPreferences: (_, { payload }: PayloadAction<PreferencesState>) =>
      payload,
  },
  extraReducers: (builder) => {
    builder.addCase(AuthActions.logout, () => initialState);
  },
});

export const PreferencesActions = PreferencesSlice.actions;
