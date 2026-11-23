import { styled } from "styled-components/native";

export const Container = styled.View`
  flex: 1;
  align-items: center;
  background-color: ${({ theme }) => theme.colors.background};
  padding: 32px 24px;
`;

export const ImageContainer = styled.View`
  margin-bottom: 20px;
  padding: 64px 80px;
`;

export const FormContainer = styled.View`
  width: 100%;
  margin-top: 12px;
  margin-bottom: 68px;
  gap: 12px;
`;

export const ButtonContainer = styled.View`
  width: 100%;
  gap: 12px;
`;

export const RegisterContainer = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 4px;
  margin-top: 12px;
`;

export const RegisterText = styled.Text`
  font-family: ${({ theme }) => theme.fonts.UnageoMedium};
  font-size: ${({ theme }) => theme.fonts.sizeSmall}px;
  color: ${({ theme }) => theme.colors.textSecondary};
  text-align: center;
`;

export const RegisterTextLink = styled(RegisterText)`
  font-family: ${({ theme }) => theme.fonts.UnageoBold};
  color: ${({ theme }) => theme.colors.textLink};
`;
