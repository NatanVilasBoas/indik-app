import { styled } from "styled-components/native";

export const Screen = styled.KeyboardAvoidingView`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.greyLight2};
`;

export const Card = styled.View`
  flex: 1;
  overflow: hidden;
  padding: 24px;
  border-top-left-radius: 16px;
  border-top-right-radius: 16px;
  background-color: ${({ theme }) => theme.colors.white};
`;
