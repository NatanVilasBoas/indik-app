/**
 * Tokens fixos do design system, iguais nos dois temas.
 * Cores que mudam entre light e dark ficam em `themes.ts` (theme.colors).
 */
export const fonts = {
  DMSansBold: "DMSansBold",
  DMSansExtraBold: "DMSansExtraBold",
  DMSansExtraLight: "DMSansExtraLight",
  DMSansLight: "DMSansLight",
  DMSansMedium: "DMSansMedium",
  DMSansRegular: "DMSansRegular",
  DMSansSemiBold: "DMSansSemiBold",
  DMSansThin: "DMSansThin",
  PlusJakartaSansBold: "PlusJakartaSansBold",
  PlusJakartaSansExtraBold: "PlusJakartaSansExtraBold",
  PlusJakartaSansExtraLight: "PlusJakartaSansExtraLight",
  PlusJakartaSansLight: "PlusJakartaSansLight",
  PlusJakartaSansMedium: "PlusJakartaSansMedium",
  PlusJakartaSansRegular: "PlusJakartaSansRegular",
  PlusJakartaSansSemiBold: "PlusJakartaSansSemiBold",
  UnageoBlack: "UnageoBlack",
  UnageoBold: "UnageoBold",
  UnageoExtraBold: "UnageoExtraBold",
  UnageoLight: "UnageoLight",
  UnageoMedium: "UnageoMedium",
  UnageoRegular: "UnageoRegular",
  UnageoSemiBold: "UnageoSemiBold",
  sizeExtraLarge: 20,
  sizeLarge: 18,
  sizeMedium: 16,
  sizeSmall: 14,
  sizeTiny: 12,
};

export const metrics = {
  safeMargin: 8,
};

/**
 * Paleta bruta. Use direto só para cores que NÃO mudam com o tema
 * (ex.: texto branco sobre imagem ou gradiente da marca).
 */
export const palette = {
  white: "#FFFFFF",
  black: "#000000",
  blackLight: "#191919",
  activeColor: "#F4FF56",
  primary: "#ADDE0E",
  primaryDark: "#0D512F",
  greyDarkest: "#282323",
  greyLight: "#E5E5E5",
  greyLight2: "#F2F2F2",
  greyLight3: "#D0D5DD",
  grey: "#8995A6",
  greyMedium: "#666666",
  greyMedium2: "#9C9C9C",
  greyMedium3: "#8A8A8A",
  redLight: "#FF8484",
  success: "#18C07A",
  error: "#F23232",
  error2: "#FF0F6F",
  warning: "#FAB218",
  primaryBlue: "#3F5DD5",
  primaryBlueLight: "#B7C3EF",
};

export type PaletteColor = keyof typeof palette;
