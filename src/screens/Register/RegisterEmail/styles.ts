import { styled } from "styled-components/native";

export const Container = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.surface};
`;

export const Title = styled.Text`
  font-family: ${({ theme }) => theme.fonts.PlusJakartaSansBold};
  font-size: 24px;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

export const OptionButton = styled.TouchableOpacity.attrs({
  activeOpacity: 0.7,
})`
  padding: 4px 8px;
  border-width: 2px;
  border-color: ${({ theme }) => theme.colors.borderSubtle};
  border-radius: 100px;
`;

export const OptionButtonText = styled.Text`
  color: ${({ theme }) => theme.colors.textPrimary};
  font-family: ${({ theme }) => theme.fonts.DMSansRegular};
  font-size: 12px;
`;
