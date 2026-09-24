import { styled } from "styled-components/native";

export const Container = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.white};
`;

export const Title = styled.Text`
  font-family: ${({ theme }) => theme.fonts.UnageoRegular};
  font-size: 24px;
  color: ${({ theme }) => theme.colors.black};
  margin-bottom: 16px;
`;

export const TitleBold = styled.Text`
  font-family: ${({ theme }) => theme.fonts.UnageoBold};
`;

export const OptionsContainer = styled.View`
  margin-top: 16px;
  padding-top: 16px;
  border-top-width: 1.6px;
  border-top-color: ${({ theme }) => theme.colors.greyLight};
  flex-direction: row;
  flex-wrap: wrap;
  gap: 12px;
`;
