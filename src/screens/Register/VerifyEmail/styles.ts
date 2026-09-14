import { styled } from "styled-components/native";

export const Container = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.white};
`;

export const Title = styled.Text`
  font-family: ${({ theme }) => theme.fonts.UnageoRegular};
  font-size: 24px;
  color: ${({ theme }) => theme.colors.black};
`;

export const TitleBold = styled(Title)`
  font-family: ${({ theme }) => theme.fonts.UnageoBold};
`;

export const TokenInputContainer = styled.View`
  margin-top: 16px;
  margin-bottom: 16px;
`;

export const ActionContainer = styled.View`
  position: absolute;
  left: 16px;
  right: 16px;
  bottom: 0px;
`;

export const InfoText = styled.Text`
  font-family: ${({ theme }) => theme.fonts.PlusJakartaSansLight};
  font-size: 14px;
`;

export const InfoTextBold = styled(InfoText)`
  font-family: ${({ theme }) => theme.fonts.PlusJakartaSansBold};
`;
