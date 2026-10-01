import Header from "@/components/Header";
import toastConfig from "@/config/toastConfig";
import ThemeProvider from "@/providers/ThemeProvider";
import { store } from "@/store";
import { Stack } from "expo-router";
import Toast from "react-native-toast-message";
import { Provider } from "react-redux";

export default function RootLayout() {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen
            name="index"
            options={{ headerShown: false, header: () => <Header /> }}
          />
        </Stack>
        <Toast visibilityTime={2500} config={toastConfig} />
      </ThemeProvider>
    </Provider>
  );
}
