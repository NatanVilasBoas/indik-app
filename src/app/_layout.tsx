import Icon from "@/components/Icon";
import toastConfig from "@/config/toastConfig";
import ThemeProvider from "@/providers/ThemeProvider";
import { Stack, useRouter } from "expo-router";
import Toast from "react-native-toast-message";

export default function RootLayout() {
  const router = useRouter();
  return (
    <ThemeProvider>
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: "transparent",
          },
          headerLeft: () =>
            router.canGoBack() ? (
              <Icon
                name="arrowLeft"
                color="black"
                onPress={() => router.back()}
              />
            ) : null,
        }}
      ></Stack>
      <Toast visibilityTime={2500} config={toastConfig} />
    </ThemeProvider>
  );
}
