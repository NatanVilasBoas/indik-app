import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { styled } from "styled-components/native";

export const Container = styled.TouchableOpacity.attrs({
  activeOpacity: 0.8,
})`
  width: 158px;
  gap: 10px;
`;

export const ImageContainer = styled.View`
  width: 100%;
  aspect-ratio: ${180 / 132};
  overflow: hidden;
  border-radius: 8px;
  background-color: ${({ theme }) => theme.colors.surfaceElevated};
`;

export const Photo = styled(Image)`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
`;

export const ImageOverlay = styled(LinearGradient).attrs({
  colors: ["rgba(0, 0, 0, 0.6)", "transparent"],
  start: { x: 0, y: 0 },
  end: { x: 0, y: 1 },
})`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 8px;
`;

export const DistanceBadge = styled.View`
  height: 20px;
  justify-content: center;
  padding: 0 8px;
  border-radius: 1000px;
  background-color: rgba(0, 0, 0, 0.8);
`;

export const DistanceLabel = styled.Text`
  color: #f5f0e8;
  font-family: ${({ theme }) => theme.fonts.UnageoRegular};
  font-size: 10px;
`;

export const FavoriteButton = styled.Pressable`
  width: 20px;
  height: 20px;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  background-color: rgba(0, 0, 0, 0.8);
`;

export const Info = styled.View`
  gap: 4px;
`;

export const Name = styled.Text`
  color: ${({ theme }) => theme.colors.textPrimary};
  font-family: ${({ theme }) => theme.fonts.UnageoBold};
  font-size: ${({ theme }) => theme.fonts.sizeSmall}px;
`;

export const Price = styled.Text`
  color: ${({ theme }) => theme.colors.textPrice};
  font-family: ${({ theme }) => theme.fonts.UnageoBold};
  font-size: ${({ theme }) => theme.fonts.sizeSmall}px;
`;

export const LocationRow = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 4px;
`;

export const Address = styled.Text`
  flex: 1;
  color: ${({ theme }) => theme.colors.textSubtle};
  font-family: ${({ theme }) => theme.fonts.UnageoRegular};
  font-size: ${({ theme }) => theme.fonts.sizeTiny}px;
`;
