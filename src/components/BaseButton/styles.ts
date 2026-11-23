import { TouchableOpacity } from "react-native";
import { styled } from "styled-components/native";
import type { ButtonVariant } from ".";
import { getButtonContentColor } from "./utils";

interface ContainerProps {
  variant: ButtonVariant;
  disabled?: boolean;
  iconOnly?: boolean;
}

export const Container = styled(TouchableOpacity)<ContainerProps>`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 10px;

  height: 52px;
  padding: ${({ iconOnly }) => (iconOnly ? "0px" : "0 16px")};

  border-radius: ${({ iconOnly }) => (iconOnly ? "24px" : "999px")};

  background-color: ${({ theme, variant, disabled }) => {
    if (disabled) return theme.colors.buttonDisabledBackground;

    switch (variant) {
      case "primary":
        return theme.colors.buttonPrimaryBackground;
      case "secondary":
        return theme.colors.buttonSecondaryBackground;
      case "ghostLight":
        return theme.colors.buttonGhostLightBackground;
      case "ghost":
      case "link":
        return "transparent";
      default:
        return theme.colors.buttonPrimaryBackground;
    }
  }};

  border-width: ${({ variant }) =>
    variant === "ghost" ? "2px" : variant === "ghostLight" ? "1.6px" : "0px"};

  border-color: ${({ theme, variant }) => {
    switch (variant) {
      case "ghost":
        return theme.colors.buttonGhostBorder;
      case "ghostLight":
        return theme.colors.buttonGhostLightBorder;
      default:
        return "transparent";
    }
  }};

  width: ${({ iconOnly }) => (iconOnly ? "48px" : "auto")};
`;

interface LabelProps {
  variant: ButtonVariant;
  disabled?: boolean;
}

export const Label = styled.Text<LabelProps>`
  font-family: ${({ theme, variant }) =>
    variant === "link" ? theme.fonts.UnageoMedium : theme.fonts.UnageoSemiBold};
  font-size: ${({ theme }) => theme.fonts.sizeSmall}px;

  color: ${({ theme, variant, disabled }) =>
    theme.colors[getButtonContentColor(variant, !!disabled)]};

  ${({ variant }) =>
    variant === "link" &&
    `
    text-decoration: underline;
  `}
`;
