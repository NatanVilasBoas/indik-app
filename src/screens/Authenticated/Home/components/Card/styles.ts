import { LinearGradient } from "expo-linear-gradient";
import { SquircleView } from "expo-squircle-view";
import { styled } from "styled-components/native";

export const CardContainer = styled(SquircleView).attrs({
  cornerSmoothing: 100,
  preserveSmoothing: false,
})`
  margin: 0 16px;
  overflow: hidden;
  border-radius: 24px;
  background-color: ${({ theme }) => theme.palette.blackLight};
`;

export const CardGradient = styled(LinearGradient).attrs({
  colors: [
    "transparent",
    "rgba(0, 0, 0, 0.08)",
    "rgba(0, 0, 0, 0.76)",
    "rgba(0, 0, 0, 0.98)",
  ],
  locations: [0, 0.46, 0.79, 1],
  start: { x: 0, y: 0 },
  end: { x: 0, y: 1 },
})`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
`;

export const CategoryBadge = styled.View`
  position: absolute;
  top: 24px;
  left: 24px;
  max-width: 60%;
  padding: 8px 14px 8px 16px;
  flex-direction: row;
  align-items: center;
  gap: 10px;
  border: 2px solid #393939;
  border-radius: 100px;
  background-color: ${({ theme }) => theme.palette.blackLight};
`;

export const CategoryLabel = styled.Text`
  flex-shrink: 1;
  color: ${({ theme }) => theme.palette.white};
  font-family: ${({ theme }) => theme.fonts.DMSansMedium};
  font-size: ${({ theme }) => theme.fonts.sizeSmall}px;
`;

export const FavoriteBadge = styled.View`
  position: absolute;
  top: 24px;
  right: 24px;
  width: 40px;
  height: 40px;
  align-items: center;
  justify-content: center;
  border-radius: 28px;
  background-color: #f7f4ed;
`;

export const Content = styled.View`
  position: absolute;
  right: 28px;
  bottom: 26px;
  left: 28px;
`;

export const InfoRow = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`;

export const StoreName = styled.Text`
  flex: 1;
  color: ${({ theme }) => theme.palette.white};
  font-family: ${({ theme }) => theme.fonts.UnageoBold};
  font-size: ${({ theme }) => theme.fonts.sizeExtraLarge + 4}px;
`;

export const Price = styled.Text`
  flex-shrink: 0;
  color: ${({ theme }) => theme.palette.activeColor};
  font-family: ${({ theme }) => theme.fonts.UnageoBold};
  font-size: ${({ theme }) => theme.fonts.sizeLarge + 2}px;
`;

export const LocationRow = styled.View`
  margin-top: 12px;
  flex-direction: row;
  align-items: center;
  gap: 8px;
`;

export const Address = styled.Text`
  flex: 1;
  color: ${({ theme }) => theme.palette.white};
  font-family: ${({ theme }) => theme.fonts.UnageoRegular};
  font-size: ${({ theme }) => theme.fonts.sizeMedium + 2}px;
`;
