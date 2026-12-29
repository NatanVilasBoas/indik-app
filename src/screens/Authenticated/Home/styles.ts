import { palette } from "@/shared/theme/tokens";
import { LinearGradient } from "expo-linear-gradient";
import { styled } from "styled-components/native";

export const Container = styled.ScrollView.attrs({
  bounces: false,
  showsVerticalScrollIndicator: false,
  contentContainerStyle: { paddingBottom: 24 },
})`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.background};
`;

export const TopSection = styled.View<{ $topInset: number }>`
  align-items: center;
  width: 100%;
  padding-top: ${({ $topInset }) => $topInset}px;
  padding-bottom: 48px;
  overflow: hidden;
`;

export const TopRow = styled.View`
  padding: 16px;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  margin-bottom: 32px;
`;

export const TopIconRow = styled(LinearGradient).attrs({
  colors: [palette.primaryBlue, "#4E6AD7"],
  locations: [0.3, 1],
  start: { x: 0, y: 0 },
  end: { x: 1, y: 0 },
})`
  padding: 8px 16px;
  flex-direction: row;
  justify-content: space-between;
  gap: 32px;
  align-items: center;
  border-radius: 100px;
`;

export const TitleContainer = styled.View`
  align-items: center;
  gap: 4px;
  margin-bottom: 32px;
`;

export const Title = styled.Text`
  font-size: ${({ theme }) => theme.fonts.sizeExtraLarge + 2}px;
  font-family: ${({ theme }) => theme.fonts.UnageoSemiBold};
  color: ${({ theme }) => theme.palette.white};
`;

export const Subtitle = styled.Text`
  font-size: ${({ theme }) => theme.fonts.sizeSmall}px;
  font-family: ${({ theme }) => theme.fonts.UnageoRegular};
  color: ${({ theme }) => theme.palette.white};
`;

export const SearchContainer = styled.View`
  margin-top: -28px;
  padding: 0 16px;
  z-index: 1;
`;

export const ContentSection = styled.View`
  padding-top: 16px;
  background-color: ${({ theme }) => theme.colors.background};
`;
