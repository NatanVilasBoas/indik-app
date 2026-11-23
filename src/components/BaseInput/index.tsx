import React, { useState } from "react";
import { TextInputProps, ViewStyle } from "react-native";
import { useTheme } from "styled-components/native";
import BaseInputContainer from "../BaseInputContainer";
import Icon from "../Icon";
import { StyledInput } from "./styles";

interface BaseInputProps extends TextInputProps {
  label?: string;
  required?: boolean;
  supportText?: string;
  disabled?: boolean;
  showLockIcon?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerStyle?: ViewStyle;
}

export default function BaseInput({
  label,
  required,
  supportText,
  value,
  onChangeText,
  disabled = false,
  leftIcon,
  rightIcon,
  containerStyle,
  showLockIcon = true,
  ...props
}: BaseInputProps) {
  const theme = useTheme();
  const [isFocused, setIsFocused] = useState(false);

  const handleClearInput = () => {
    if (onChangeText) {
      onChangeText("");
    }
  };

  return (
    <BaseInputContainer
      label={label}
      required={required}
      supportText={supportText}
      disabled={disabled}
      focused={isFocused}
      leftIcon={leftIcon}
      containerStyle={containerStyle}
      rightIcon={
        rightIcon || (
          <>
            {value !== "" && disabled === false && isFocused && (
              <Icon name="clear" onPress={handleClearInput} color="grey" />
            )}
            {disabled && showLockIcon && (
              <Icon name="lockThin" color="icon" size={18} />
            )}
          </>
        )
      }
    >
      <StyledInput
        autoCapitalize="none"
        editable={!disabled}
        disabled={disabled}
        value={value}
        onChangeText={onChangeText}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholderTextColor={theme.colors.placeholder}
        {...props}
      />
    </BaseInputContainer>
  );
}
