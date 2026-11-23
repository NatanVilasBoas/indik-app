import { styled } from "styled-components/native";

export const Container = styled.View`
  position: absolute;
  bottom: 0px;
  left: 16px;
  right: 16px;
`;

export const Content = styled.TouchableOpacity.attrs({
  activeOpacity: 0.7,
})`
  background-color: ${({ disabled, theme }) =>
    disabled
      ? theme.colors.buttonDisabledBackground
      : theme.colors.buttonSecondaryBackground};
  padding: 20px 68px;
  border-radius: 100px;
  align-items: center;
  justify-content: center;
  align-self: flex-end;
`;
