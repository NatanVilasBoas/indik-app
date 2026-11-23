import React from "react";
import { ActivityIndicator, TouchableOpacityProps } from "react-native";
import { useTheme } from "styled-components/native";
import Icon, { IconName } from "../Icon";
import { Container, Label } from "./styles";
import { getButtonContentColor } from "./utils";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "ghost"
  | "ghostLight"
  | "link";

interface BaseButtonProps extends TouchableOpacityProps {
  title?: string;
  variant?: ButtonVariant;
  disabled?: boolean;
  loading?: boolean;
  leftIcon?: IconName;
  rightIcon?: IconName;
  iconOnly?: boolean;
}

export default function BaseButton({
  title,
  variant = "primary",
  disabled = false,
  loading = false,
  leftIcon,
  rightIcon,
  iconOnly = false,
  ...props
}: BaseButtonProps) {
  const theme = useTheme();
  const isDisabled = disabled || loading;
  const iconColor = getButtonContentColor(variant, isDisabled);

  return (
    <Container
      activeOpacity={0.7}
      variant={variant}
      disabled={isDisabled}
      iconOnly={iconOnly}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={theme.colors[iconColor]} />
      ) : (
        <>
          {leftIcon && !iconOnly && (
            <Icon
              name={leftIcon}
              color={iconColor}
              size={18}
            />
          )}

          {!iconOnly && title && (
            <Label variant={variant} disabled={isDisabled}>
              {title}
            </Label>
          )}

          {rightIcon && !iconOnly && (
            <Icon
              name={rightIcon}
              color={iconColor}
              size={18}
            />
          )}

          {iconOnly && leftIcon && (
            <Icon
              name={leftIcon}
              color={iconColor}
              size={18}
            />
          )}
        </>
      )}
    </Container>
  );
}
