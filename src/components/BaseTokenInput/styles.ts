import { TextInput } from "react-native";
import { styled } from "styled-components/native";

interface InputProps {
  isFocused?: boolean;
  disabled?: boolean;
}

export const Container = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
`;

export const Input = styled(TextInput)<InputProps>`
  border-width: 2px;
  border-color: ${({ isFocused, theme }) =>
    isFocused ? theme.colors.borderFocused : theme.colors.border};
  border-radius: 12px;
  font-size: ${({ theme }) => theme.fonts.sizeMedium}px;
  font-family: ${({ theme }) => theme.fonts.PlusJakartaSansRegular};
  background-color: ${({ disabled, theme }) =>
    disabled
      ? theme.colors.inputDisabledBackground
      : theme.colors.surfaceElevated};
  color: ${({ theme }) => theme.colors.textPrimary};
`;
