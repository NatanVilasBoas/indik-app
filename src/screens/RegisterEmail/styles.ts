import { styled } from "styled-components/native";

export const Container = styled.KeyboardAvoidingView`
  flex: 1;
  padding: 16px 24px;
  background-color: ${({ theme }) => theme.colors.white};
`;

export const Title = styled.Text`
  font-family: ${({ theme }) => theme.fonts.PlusJakartaSansBold};
  font-size: 24px;
  color: ${({ theme }) => theme.colors.black};
`;

export const OptionButton = styled.TouchableOpacity.attrs({
  activeOpacity: 0.7,
})`
  padding: 4px 8px;
  border-width: 2px;
  border-color: ${({ theme }) => theme.colors.greyLight2};
  border-radius: 100px;
`;

export const OptionButtonText = styled.Text`
  color: ${({ theme }) => theme.colors.black};
  font-family: ${({ theme }) => theme.fonts.DMSansRegular};
  font-size: 12px;
`;
