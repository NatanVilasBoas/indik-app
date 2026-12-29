import { api } from "@/services/api";
import { configureStore } from "@reduxjs/toolkit";
import { listenerMiddleware } from "./listeners";
import { AuthSlice } from "./slices/auth";
import { PreferencesSlice } from "./slices/preferences";
import { RegisterSlice } from "./slices/register";

export const store = configureStore({
  reducer: {
    register: RegisterSlice.reducer,
    auth: AuthSlice.reducer,
    preferences: PreferencesSlice.reducer,
    [api.reducerPath]: api.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .prepend(listenerMiddleware.middleware)
      .concat(api.middleware),
  enhancers: (getDefaultEnhancers) => {
    if (__DEV__) {
      // Keep the development-only debugger out of production bundles.
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const reactotron = require("../devtools/ReactotronConfig").default;
      return getDefaultEnhancers().concat(reactotron.createEnhancer());
    }

    return getDefaultEnhancers();
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
