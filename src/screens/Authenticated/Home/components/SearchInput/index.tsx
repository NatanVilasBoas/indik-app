import BaseInput from "@/components/BaseInput";
import Icon from "@/components/Icon";
import React from "react";
import { TextInputProps, View } from "react-native";
import { useTheme } from "styled-components/native";

interface BaseSearchInputProps extends TextInputProps {
  label?: string;
  required?: boolean;
  supportText?: string;
  disabled?: boolean;
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  onPressFilter?: () => void;
}

const SearchInput = ({
  label,
  required,
  supportText,
  disabled,
  placeholder,
  value,
  onChangeText,
  onPressFilter,
  ...props
}: BaseSearchInputProps) => {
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
      containerStyle={{
        width: "100%",
        backgroundColor: theme.colors.surfaceElevated,
        height: 56,
        borderRadius: 8,
      }}
      {...props}
      leftIcon={
        <View style={{ paddingLeft: 16 }}>
          <Icon name="searchIndika" color="icon" size={18} />
        </View>
      }
      rightIcon={
        <View style={{ paddingRight: 16 }}>
          <Icon name="filter" color="icon" size={18} onPress={onPressFilter} />
        </View>
      }
    />
  );
};

export default SearchInput;
