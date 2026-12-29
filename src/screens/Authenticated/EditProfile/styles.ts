import { styled } from "styled-components/native";

export const Container = styled.KeyboardAvoidingView`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.surface};
`;

export const Header = styled.View`
  flex-direction: row;
  align-items: center;
  padding: 16px;
`;

export const BackButton = styled.Pressable`
  width: 56px;
  height: 48px;
  align-items: center;
  justify-content: center;
`;

export const HeaderTitle = styled.Text`
  flex: 1;
  font-size: ${({ theme }) => theme.fonts.sizeLarge}px;
  font-family: ${({ theme }) => theme.fonts.DMSansSemiBold};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

export const Sheet = styled.View`
  flex: 1;
  overflow: hidden;
  border-top-left-radius: 40px;
  border-top-right-radius: 40px;
  background-color: ${({ theme }) => theme.colors.surface};
`;

export const SheetContent = styled.ScrollView.attrs({
  showsVerticalScrollIndicator: false,
  keyboardShouldPersistTaps: "handled",
  contentContainerStyle: { paddingBottom: 24 },
})`
  flex: 1;
`;

export const UserInfo = styled.View`
  align-items: center;
  padding: 22px 16px 12px;
`;

export const UserName = styled.Text`
  margin-top: 8px;
  font-size: ${({ theme }) => theme.fonts.sizeExtraLarge}px;
  font-family: ${({ theme }) => theme.fonts.UnageoSemiBold};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

export const UserSubtitle = styled.Text`
  font-size: ${({ theme }) => theme.fonts.sizeTiny}px;
  font-family: ${({ theme }) => theme.fonts.DMSansRegular};
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const Section = styled.View`
  padding: 16px 16px 0;
`;

export const SectionTitle = styled.Text`
  margin-bottom: 12px;
  font-size: ${({ theme }) => theme.fonts.sizeMedium}px;
  font-family: ${({ theme }) => theme.fonts.PlusJakartaSansBold};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

export const BasicData = styled.View`
  gap: 10px;
  padding: 16px 0 24px;
  border-bottom-width: 1px;
  border-bottom-color: ${({ theme }) => theme.colors.border};
`;

export const Field = styled.View`
  gap: 4px;
`;

export const ErrorText = styled.Text`
  margin-left: 12px;
  font-size: ${({ theme }) => theme.fonts.sizeTiny}px;
  font-family: ${({ theme }) => theme.fonts.DMSansRegular};
  color: ${({ theme }) => theme.colors.danger};
`;

export const Footer = styled.View`
  padding: 24px 16px 0;
  border-top-width: 1px;
  border-top-color: ${({ theme }) => theme.colors.border};
  background-color: ${({ theme }) => theme.colors.surface};
`;
