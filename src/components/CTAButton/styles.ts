import { styled } from "styled-components/native";

export const Container = styled.View<{ $bottomOffset: number }>`
  position: absolute;
  bottom: ${({ $bottomOffset }) => `${$bottomOffset}px`};
  left: 16px;
  right: 16px;
`;

export const Content = styled.TouchableOpacity.attrs({
  activeOpacity: 0.7,
})`
  background-color: ${({ theme }) => theme.colors.black};
  padding: 12px 16px;
  border-radius: 100px;
  align-items: center;
  justify-content: center;
  align-self: flex-end;
`;
