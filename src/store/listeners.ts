import { api } from "@/services/api";
import { tokenStorage } from "@/services/tokenStorage";
import { createListenerMiddleware } from "@reduxjs/toolkit";
import { AuthActions } from "./slices/auth";

export const listenerMiddleware = createListenerMiddleware();

// Mantém os tokens persistidos no SecureStore sempre que mudarem.
listenerMiddleware.startListening({
  actionCreator: AuthActions.setCredentials,
  effect: async ({ payload }) => {
    await tokenStorage.save(payload);
  },
});

listenerMiddleware.startListening({
  actionCreator: AuthActions.logout,
  effect: async (_, { dispatch }) => {
    dispatch(api.util.resetApiState());
    await tokenStorage.clear();
  },
});
