import { fonts, metrics, palette } from "./tokens";

export type ThemeMode = "light" | "dark";

/**
 * Cores semânticas: nomeadas pelo uso, não pela aparência.
 * Light segue a aba "ALTA FIDELIDADE | LIGHT MODE" do Figma,
 * dark segue a aba "ALTA FIDELIDADE | DARK MODE".
 */
export interface ThemeColors {
  // Fundos
  background: string;
  backgroundSecondary: string;
  surface: string;
  surfaceElevated: string;

  // Textos
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  textSubtle: string;
  textPrice: string;
  textDisabled: string;
  textLink: string;
  placeholder: string;

  // Bordas
  border: string;
  borderSubtle: string;
  borderFocused: string;

  // Inputs
  inputBackground: string;
  inputDisabledBackground: string;
  inputIcon: string;
  inputLabel: string;

  // Ícones
  icon: string;
  onPrimary: string;
  onDisabled: string;

  // Botões
  buttonPrimaryBackground: string;
  buttonPrimaryText: string;
  buttonSecondaryBackground: string;
  buttonSecondaryText: string;
  buttonGhostBorder: string;
  buttonGhostLightBackground: string;
  buttonGhostLightBorder: string;
  buttonGhostText: string;
  buttonDisabledBackground: string;
  buttonDisabledText: string;

  // Chips
  chipBorder: string;
  chipText: string;
  chipSelectedBackground: string;
  chipSelectedBorder: string;
  chipSelectedText: string;

  // Radio
  radioBorder: string;
  radioSelectedBackground: string;
  radioSelectedCheck: string;
  radioDisabled: string;

  // Progresso / força da senha
  progressTrack: string;
  progressFill: string;
  strengthStrong: string;

  // Tab bar
  tabBarBackground: string;
  tabBarBorder: string;
  tabBarActiveBackground: string;
  tabBarActive: string;
  tabBarInactive: string;

  // Perfil
  profileHeaderStart: string;
  profileHeaderEnd: string;
  profileActionBackground: string;
  profileActionBorder: string;
  dayItemBackground: string;
  dayItemText: string;
  dayItemSelectedBackground: string;
  dayItemSelectedText: string;

  // Editar perfil
  editProfileHeaderStart: string;
  editProfileHeaderEnd: string;
  editProfileCalendarIcon: string;
  tasteFreeTimeStroke: string;
  tasteMusicStroke: string;
  tasteFoodStroke: string;

  // Feedback
  danger: string;

  // Logo
  logoTint?: string;
}

const lightColors: ThemeColors = {
  background: palette.white,
  backgroundSecondary: palette.greyLight2,
  surface: palette.white,
  surfaceElevated: palette.white,

  textPrimary: palette.black,
  textSecondary: palette.greyMedium2,
  textMuted: palette.greyMedium,
  textSubtle: "rgba(27, 27, 27, 0.5)",
  textPrice: "#0E9446",
  textDisabled: palette.greyMedium,
  textLink: palette.black,
  placeholder: palette.greyMedium2,

  border: palette.greyLight,
  borderSubtle: palette.greyLight2,
  borderFocused: palette.grey,

  inputBackground: "transparent",
  inputDisabledBackground: palette.greyLight2,
  inputIcon: palette.primaryDark,
  inputLabel: "rgba(0, 0, 0, 0.6)",

  icon: palette.black,
  onPrimary: palette.primaryDark,
  onDisabled: palette.white,

  buttonPrimaryBackground: palette.black,
  buttonPrimaryText: palette.white,
  buttonSecondaryBackground: palette.primary,
  buttonSecondaryText: palette.primaryDark,
  buttonGhostBorder: palette.black,
  buttonGhostLightBackground: "transparent",
  buttonGhostLightBorder: palette.greyLight,
  buttonGhostText: palette.greyDarkest,
  buttonDisabledBackground: palette.greyLight,
  buttonDisabledText: palette.greyMedium,

  chipBorder: palette.greyLight,
  chipText: palette.black,
  chipSelectedBackground: palette.blackLight,
  chipSelectedBorder: palette.greyLight,
  chipSelectedText: palette.white,

  radioBorder: palette.greyLight3,
  radioSelectedBackground: palette.black,
  radioSelectedCheck: palette.white,
  radioDisabled: palette.greyLight,

  progressTrack: palette.greyLight,
  progressFill: palette.primary,
  strengthStrong: palette.success,

  tabBarBackground: palette.white,
  tabBarBorder: palette.greyLight,
  tabBarActiveBackground: palette.activeColor,
  tabBarActive: palette.black,
  tabBarInactive: palette.greyMedium3,

  profileHeaderStart: "#F4F6FD",
  profileHeaderEnd: "#C9D2F5",
  profileActionBackground: palette.white,
  profileActionBorder: palette.greyLight,
  dayItemBackground: palette.greyLight2,
  dayItemText: palette.black,
  dayItemSelectedBackground: palette.black,
  dayItemSelectedText: "#24E886",

  editProfileHeaderStart: "#F3F3F3",
  editProfileHeaderEnd: "#F3F3F3",
  editProfileCalendarIcon: palette.grey,
  tasteFreeTimeStroke: "#791E02",
  tasteMusicStroke: "#B3009B",
  tasteFoodStroke: "#590000",

  danger: palette.error2,

  logoTint: undefined,
};

const darkColors: ThemeColors = {
  background: "#04070D",
  backgroundSecondary: "#1A1E28",
  surface: palette.black,
  surfaceElevated: "#1A1E28",

  textPrimary: "#E4EBF0",
  textSecondary: "#BDC7D6",
  textMuted: "rgba(228, 235, 240, 0.6)",
  textSubtle: "#7B7D84",
  textPrice: "#24E886",
  textDisabled: "#7B7D84",
  textLink: palette.activeColor,
  placeholder: "#7B7D84",

  border: "#282D38",
  borderSubtle: "#282D38",
  borderFocused: "#A59CAE",

  inputBackground: "#1A1E28",
  inputDisabledBackground: "#282D38",
  inputIcon: "#E4EBF0",
  inputLabel: "#E4EBF0",

  icon: "#E4EBF0",
  onPrimary: "#093A22",
  onDisabled: "#7B7D84",

  buttonPrimaryBackground: "#E4EBF0",
  buttonPrimaryText: "#04070D",
  buttonSecondaryBackground: palette.primary,
  buttonSecondaryText: "#093A22",
  buttonGhostBorder: "#BDC7D6",
  buttonGhostLightBackground: "#1A1E28",
  buttonGhostLightBorder: "#1A1E28",
  buttonGhostText: "#BDC7D6",
  buttonDisabledBackground: "#1A1E28",
  buttonDisabledText: "#7B7D84",

  chipBorder: "#BDC7D6",
  chipText: "#BDC7D6",
  chipSelectedBackground: "#1A1E28",
  chipSelectedBorder: "#282D38",
  chipSelectedText: "#FBFBFB",

  radioBorder: "#BDC7D6",
  radioSelectedBackground: palette.primary,
  radioSelectedCheck: "#093A22",
  radioDisabled: "#282D38",

  progressTrack: "rgba(255, 255, 255, 0.1)",
  progressFill: "#A2D00B",
  strengthStrong: "#1FC572",

  tabBarBackground: palette.black,
  tabBarBorder: palette.black,
  tabBarActiveBackground: "#1A1A1A",
  tabBarActive: "#6EF074",
  tabBarInactive: "#BDC7D6",

  profileHeaderStart: palette.black,
  profileHeaderEnd: "#04070D",
  profileActionBackground: "#1A1E28",
  profileActionBorder: "#282D38",
  dayItemBackground: "#282D38",
  dayItemText: "#BDC7D6",
  dayItemSelectedBackground: "#BDC7D6",
  dayItemSelectedText: "#04070D",

  editProfileHeaderStart: "#041027",
  editProfileHeaderEnd: "#0E44BA",
  editProfileCalendarIcon: "#E4EBF0",
  tasteFreeTimeStroke: palette.white,
  tasteMusicStroke: palette.black,
  tasteFoodStroke: "#C20C0C",

  danger: palette.error2,

  logoTint: palette.primary,
};

/** Paradas de um gradiente (da primeira para a última cor). */
export type GradientColors = readonly [string, string, ...string[]];

/**
 * Gradientes que dependem do tema. `null` = sem gradiente naquele tema,
 * usa a cor sólida equivalente de `colors`.
 */
export interface ThemeGradients {
  /** Ícone ativo da tab bar (diagonal: amarelo no topo, verde embaixo). */
  tabBarActiveIcon: GradientColors | null;
  /** Texto do dia selecionado em "Dias que você costuma sair" (radial). */
  dayItemSelectedText: GradientColors | null;
}

const lightGradients: ThemeGradients = {
  tabBarActiveIcon: null,
  dayItemSelectedText: ["#F4FF56", "#24E886", "#FD23D5"],
};

const darkGradients: ThemeGradients = {
  tabBarActiveIcon: ["#F4FF56", "#24E886"],
  dayItemSelectedText: null,
};

/**
 * Cores do mapa (MapLibre). Tiradas das telas de Mapa do Figma.
 * Ruas sem nome e sem prédios: o mapa só serve de fundo para os pins.
 */
export interface MapColors {
  background: string;
  park: string;
  water: string;
  /** Ruas comuns. */
  road: string;
  /** Contorno das ruas comuns (`null` = sem contorno). */
  roadCasing: string | null;
  /** Avenidas e vias principais. */
  roadMajor: string;
  roadMajorCasing: string | null;
  /** Balão dos pins de local. */
  pinBackground: string;
  pinText: string;
  pinSubtext: string;
  /** Pin selecionado (cores invertidas, como no Figma). */
  pinSelectedBackground: string;
  pinSelectedText: string;
}

const lightMapColors: MapColors = {
  background: "#F5F3F3",
  park: "#B3E5C5",
  water: "#C9DAEA",
  road: "#FCFCFC",
  roadCasing: "#D8E0E4",
  roadMajor: "#8AA4C0",
  roadMajorCasing: "#7290B2",
  pinBackground: palette.white,
  pinText: palette.black,
  pinSubtext: palette.greyMedium3,
  pinSelectedBackground: palette.blackLight,
  pinSelectedText: palette.white,
};

const darkMapColors: MapColors = {
  background: "#1C2C4C",
  park: "#1D3A48",
  water: "#14213B",
  road: "#304C78",
  roadCasing: null,
  roadMajor: "#3A5A8C",
  roadMajorCasing: null,
  pinBackground: "#1A1E28",
  pinText: "#E4EBF0",
  pinSubtext: "#7B7D84",
  pinSelectedBackground: "#E4EBF0",
  pinSelectedText: "#04070D",
};

const buildTheme = (
  mode: ThemeMode,
  colors: ThemeColors,
  gradients: ThemeGradients,
  map: MapColors,
) => ({
  mode,
  fonts,
  metrics,
  palette,
  colors,
  gradients,
  map,
});

export const lightTheme = buildTheme(
  "light",
  lightColors,
  lightGradients,
  lightMapColors,
);
export const darkTheme = buildTheme(
  "dark",
  darkColors,
  darkGradients,
  darkMapColors,
);

export const themes: Record<ThemeMode, AppTheme> = {
  light: lightTheme,
  dark: darkTheme,
};

export type AppTheme = ReturnType<typeof buildTheme>;
export type ThemeColor = keyof ThemeColors;
