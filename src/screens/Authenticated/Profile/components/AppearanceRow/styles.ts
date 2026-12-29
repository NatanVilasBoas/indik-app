import { styled } from "styled-components/native";

export const Value = styled.Text`
  font-size: ${({ theme }) => theme.fonts.sizeSmall}px;
  font-family: ${({ theme }) => theme.fonts.DMSansRegular};
  color: ${({ theme }) => theme.colors.textSubtle};
`;

export const Chevron = styled.View<{ $expanded: boolean }>`
  transform: rotate(${({ $expanded }) => ($expanded ? "90deg" : "0deg")});
`;

export const Options = styled.View`
  gap: 20px;
  padding: 4px 16px 20px;
`;
