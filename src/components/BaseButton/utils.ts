import { ThemeColor } from "@/shared/theme/themes";
import type { ButtonVariant } from ".";

/** Cor (token) do texto e dos ícones do botão, por variante. */
export const getButtonContentColor = (
  variant: ButtonVariant,
  disabled: boolean,
): ThemeColor => {
  if (disabled) return "buttonDisabledText";

  switch (variant) {
    case "secondary":
      return "buttonSecondaryText";
    case "ghost":
    case "ghostLight":
    case "link":
      return "buttonGhostText";
    case "primary":
    default:
      return "buttonPrimaryText";
  }
};
