import {
  ThemePreference,
  themePreferenceStorage,
} from "@/shared/theme/themePreferenceStorage";
import { ThemeMode, themes } from "@/shared/theme/themes";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { Appearance, useColorScheme } from "react-native";
import { ThemeProvider as StyledThemeProvider } from "styled-components";

SplashScreen.preventAutoHideAsync();

interface ThemeModeContextValue {
  /** Tema efetivamente aplicado. */
  mode: ThemeMode;
  /** Escolha do usuário: seguir o SO ou forçar light/dark. */
  preference: ThemePreference;
  setPreference: (preference: ThemePreference) => void;
}

const ThemeModeContext = createContext<ThemeModeContextValue | null>(null);

export const useThemeMode = () => {
  const context = useContext(ThemeModeContext);

  if (!context) {
    throw new Error("useThemeMode deve ser usado dentro do ThemeProvider");
  }

  return context;
};

export default function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const systemScheme = useColorScheme();
  const [preference, setPreferenceState] = useState<ThemePreference>("system");
  const [preferenceLoaded, setPreferenceLoaded] = useState(false);

  const [fontsLoaded] = useFonts({
    DMSansBold: require("../../assets/fonts/Dm_Sans/DMSans-Bold.ttf"),
    DMSansExtraBold: require("../../assets/fonts/Dm_Sans/DMSans-ExtraBold.ttf"),
    DMSansExtraLight: require("../../assets/fonts/Dm_Sans/DMSans-ExtraLight.ttf"),
    DMSansLight: require("../../assets/fonts/Dm_Sans/DMSans-Light.ttf"),
    DMSansMedium: require("../../assets/fonts/Dm_Sans/DMSans-Medium.ttf"),
    DMSansRegular: require("../../assets/fonts/Dm_Sans/DMSans-Regular.ttf"),
    DMSansSemiBold: require("../../assets/fonts/Dm_Sans/DMSans-SemiBold.ttf"),
    DMSansThin: require("../../assets/fonts/Dm_Sans/DMSans-Thin.ttf"),
    PlusJakartaSansBold: require("../../assets/fonts/Plus_Jakarta_Sans/PlusJakartaSans-Bold.ttf"),
    PlusJakartaSansExtraBold: require("../../assets/fonts/Plus_Jakarta_Sans/PlusJakartaSans-ExtraBold.ttf"),
    PlusJakartaSansExtraLight: require("../../assets/fonts/Plus_Jakarta_Sans/PlusJakartaSans-ExtraLight.ttf"),
    PlusJakartaSansLight: require("../../assets/fonts/Plus_Jakarta_Sans/PlusJakartaSans-Light.ttf"),
    PlusJakartaSansMedium: require("../../assets/fonts/Plus_Jakarta_Sans/PlusJakartaSans-Medium.ttf"),
    PlusJakartaSansRegular: require("../../assets/fonts/Plus_Jakarta_Sans/PlusJakartaSans-Regular.ttf"),
    PlusJakartaSansSemiBold: require("../../assets/fonts/Plus_Jakarta_Sans/PlusJakartaSans-SemiBold.ttf"),
    UnageoBlack: require("../../assets/fonts/Unageo/Unageo-Black.ttf"),
    UnageoBold: require("../../assets/fonts/Unageo/Unageo-Bold.ttf"),
    UnageoExtraBold: require("../../assets/fonts/Unageo/Unageo-ExtraBold.ttf"),
    UnageoLight: require("../../assets/fonts/Unageo/Unageo-Light.ttf"),
    UnageoMedium: require("../../assets/fonts/Unageo/Unageo-Medium.ttf"),
    UnageoRegular: require("../../assets/fonts/Unageo/Unageo-Regular.ttf"),
    UnageoSemiBold: require("../../assets/fonts/Unageo/Unageo-SemiBold.ttf"),
  });

  useEffect(() => {
    themePreferenceStorage.load().then((stored) => {
      setPreferenceState(stored);
      setPreferenceLoaded(true);
    });
  }, []);

  // Faz componentes nativos (teclado, alertas, date picker) seguirem o tema.
  // `unspecified` devolve o controle para o SO.
  useEffect(() => {
    if (!preferenceLoaded) return;
    Appearance.setColorScheme(
      preference === "system" ? "unspecified" : preference,
    );
  }, [preference, preferenceLoaded]);

  useEffect(() => {
    if (fontsLoaded && preferenceLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, preferenceLoaded]);

  const setPreference = useCallback((next: ThemePreference) => {
    setPreferenceState(next);
    themePreferenceStorage.save(next);
  }, []);

  const mode: ThemeMode =
    preference === "system"
      ? systemScheme === "dark"
        ? "dark"
        : "light"
      : preference;

  const contextValue = useMemo(
    () => ({ mode, preference, setPreference }),
    [mode, preference, setPreference],
  );

  return (
    <ThemeModeContext.Provider value={contextValue}>
      <StyledThemeProvider theme={themes[mode]}>
        <StatusBar style={mode === "dark" ? "light" : "dark"} />
        {children}
      </StyledThemeProvider>
    </ThemeModeContext.Provider>
  );
}
