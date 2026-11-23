import * as SecureStore from "expo-secure-store";

export type ThemePreference = "system" | "light" | "dark";

const THEME_PREFERENCE_KEY = "indika.themePreference";

const isThemePreference = (value: unknown): value is ThemePreference =>
  value === "system" || value === "light" || value === "dark";

export const themePreferenceStorage = {
  async load(): Promise<ThemePreference> {
    try {
      const value = await SecureStore.getItemAsync(THEME_PREFERENCE_KEY);
      return isThemePreference(value) ? value : "system";
    } catch {
      return "system";
    }
  },

  async save(preference: ThemePreference) {
    try {
      await SecureStore.setItemAsync(THEME_PREFERENCE_KEY, preference);
    } catch {
      // Falha ao salvar não deve quebrar a troca de tema.
    }
  },
};
