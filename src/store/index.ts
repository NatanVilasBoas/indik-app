import { configureStore } from "@reduxjs/toolkit";
import { RegisterSlice } from "./slices/register";

export const store = configureStore({
  reducer: {
    register: RegisterSlice.reducer,
  },
  enhancers: (getDefaultEnhancers) => {
    if (__DEV__) {
      console.log("Configuring store with Reactotron enhancer");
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
