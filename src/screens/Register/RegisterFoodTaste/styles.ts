import { styled } from "styled-components/native";

export const Container = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.surface};
`;

export const Title = styled.Text`
  font-family: ${({ theme }) => theme.fonts.UnageoRegular};
  font-size: 24px;
  color: ${({ theme }) => theme.colors.textPrimary};
  margin-bottom: 16px;
`;

export const TitleBold = styled.Text`
  font-family: ${({ theme }) => theme.fonts.UnageoBold};
`;

export const OptionsContainer = styled.ScrollView.attrs({
  showsVerticalScrollIndicator: false,
  contentContainerStyle: {
    flexDirection: "row",
    flexWrap: "wrap",
    columnGap: 12,
    rowGap: 12,
    paddingBottom: 16,
  },
})`
  flex: 1;
  margin-top: 16px;
  padding-top: 16px;
  border-top-width: 1.6px;
  border-top-color: ${({ theme }) => theme.colors.border};
`;
