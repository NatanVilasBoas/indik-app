import { styled } from "styled-components/native";

export const Container = styled.TouchableOpacity.attrs({
  activeOpacity: 0.7,
})<{ $bottomOffset: number }>`
  background-color: ${({ theme }) => theme.colors.black};
  padding: 12px 16px;
  border-radius: 8px;
  align-items: center;
  justify-content: center;
  position: absolute;
  bottom: ${({ $bottomOffset }) => `${$bottomOffset}px`};
  left: 16px;
  right: 16px;
`;
