import { styled } from "styled-components/native";

export const Container = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.white};
`;

export const Title = styled.Text`
  font-family: ${({ theme }) => theme.fonts.PlusJakartaSansBold};
  font-size: 24px;
  color: ${({ theme }) => theme.colors.black};
`;
