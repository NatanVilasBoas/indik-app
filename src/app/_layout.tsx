import Header from "@/components/Header";
import toastConfig from "@/config/toastConfig";
import ThemeProvider from "@/providers/ThemeProvider";
import { Stack } from "expo-router";
import Toast from "react-native-toast-message";

export default function RootLayout() {
  return (
    <ThemeProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen
          name="index"
          options={{ headerShown: false, header: () => <Header /> }}
        />
      </Stack>
      <Toast visibilityTime={2500} config={toastConfig} />
    </ThemeProvider>
  );
}
