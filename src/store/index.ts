import { configureStore } from "@reduxjs/toolkit";
import { RegisterSlice } from "./slices/register";

export const store = configureStore({
  reducer: {
    register: RegisterSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
