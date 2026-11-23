import { LinearGradient } from "expo-linear-gradient";
import { useTheme } from "styled-components/native";
import React from "react";
import BaseInput from "../BaseInput";
import Icon from "../Icon";

interface BaseLinkInputProps {
  label?: string;
  required?: boolean;
  supportText?: string;
  disabled?: boolean;
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
}

const BaseLinkInput = ({
  label,
  required,
  supportText,
  disabled,
  placeholder,
  value,
  onChangeText,
}: BaseLinkInputProps) => {
  const theme = useTheme();

  return (
    <BaseInput
      label={label}
      required={required}
      supportText={supportText}
      disabled={disabled}
      placeholder={placeholder}
      showLockIcon={false}
      value={value}
      onChangeText={onChangeText}
      leftIcon={
        <LinearGradient
          colors={[
            theme.colors.border,
            disabled
              ? theme.colors.inputDisabledBackground
              : theme.colors.surfaceElevated,
          ]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{
            borderTopLeftRadius: 100,
            borderBottomLeftRadius: 100,
            alignItems: "center",
            justifyContent: "center",
            width: 46,
            height: 46,
          }}
        >
          <Icon name="link" color="icon" size={18} />
        </LinearGradient>
      }
    />
  );
};

export default BaseLinkInput;
