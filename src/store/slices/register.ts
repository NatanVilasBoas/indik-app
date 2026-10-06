import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RegisterState } from "../types";

const initialState: RegisterState = {
  isLoading: false,
  error: null,
  registerData: {
    name: "",
    email: "",
    birthDate: "",
    cellphone: "",
    foodPreferences: [],
    drinkPreferences: [],
    freeTimePreferences: [],
    musicPreferences: [],
    weekDayPreferences: [],
    password: "",
  },
};

export const RegisterSlice = createSlice({
  name: "register",
  initialState,
  reducers: {
    setRegisterData: (
      state,
      { payload }: PayloadAction<Partial<RegisterState["registerData"]>>,
    ) => {
      state.registerData = { ...state.registerData, ...payload };
    },
    clearRegisterData: (state) => {
      state.registerData = initialState.registerData;
    },
  },
});

export const RegisterActions = RegisterSlice.actions;
