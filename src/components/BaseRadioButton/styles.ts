import { styled } from "styled-components/native";

export const Container = styled.TouchableOpacity.attrs({
  activeOpacity: 0.7,
})`
  flex-direction: row;
  align-items: center;
  gap: 16px;
`;

export const RadioCircle = styled.View<{
  selected: boolean;
  disabled?: boolean;
}>`
  width: 16px;
  height: 16px;
  border-radius: 10px;
  border-width: 1px;
  border-color: ${({ disabled, selected, theme }) =>
    disabled
      ? theme.colors.greyLight
      : selected
        ? theme.colors.black
        : theme.colors.greyLight3};
  align-items: center;
  justify-content: center;
`;

export const SelectedCircle = styled.View<{ disabled?: boolean }>`
  width: 16px;
  height: 16px;
  border-radius: 10px;
  background-color: ${({ disabled, theme }) =>
    disabled ? theme.colors.greyLight : theme.colors.black};
  justify-content: center;
  align-items: center;
`;

export const Label = styled.Text<{ disabled?: boolean; selected: boolean }>`
  font-family: ${({ theme, selected }) =>
    selected ? theme.fonts.UnageoSemiBold : theme.fonts.UnageoRegular};
  font-size: 16px;
  color: ${({ disabled, theme }) =>
    disabled ? theme.colors.greyLight : theme.colors.black};
`;
