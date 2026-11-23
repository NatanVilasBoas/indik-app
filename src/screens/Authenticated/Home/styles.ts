import { palette } from "@/shared/theme/tokens";
import { LinearGradient } from "expo-linear-gradient";
import { styled } from "styled-components/native";

export const Container = styled.ScrollView.attrs({
  bounces: false,
  contentContainerStyle: {
    flex: 1,
  },
})``;

export const TopContent = styled.View`
  justify-content: space-between;
  align-items: center;
  width: 100%;
  height: 59%;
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

export const Title = styled.Text`
  font-size: ${({ theme }) => theme.fonts.sizeExtraLarge + 2}px;
  font-family: ${({ theme }) => theme.fonts.UnageoSemiBold};
  color: ${({ theme }) => theme.palette.white};
`;

export const Subtitle = styled.Text`
  font-size: ${({ theme }) => theme.fonts.sizeSmall}px;
  font-family: ${({ theme }) => theme.fonts.UnageoRegular};
  color: ${({ theme }) => theme.palette.white};
  margin-top: 4px;
`;

export const BottomBackground = styled.View`
  position: absolute;
  bottom: 0;
  background-color: ${({ theme }) => theme.colors.background};
  height: 35%;
  width: 100%;
`;

export const BottomContent = styled.View`
  position: absolute;
  bottom: 0;
  padding: 16px;
  flex-direction: row;
  justify-content: space-between;
  align-items: flex-start;
  width: 100%;
  height: 41%;
`;
