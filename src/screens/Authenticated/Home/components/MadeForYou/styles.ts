import { Image } from "expo-image";
import { styled } from "styled-components/native";

export const Container = styled.View`
  padding: 24px 0 16px;
  gap: 16px;
`;

export const Header = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
`;

export const TitleRow = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 4px;
`;

export const HeaderIcon = styled(Image)`
  width: 22px;
  height: 22px;
`;

export const Title = styled.Text`
  color: ${({ theme }) => theme.colors.textPrimary};
  font-family: ${({ theme }) => theme.fonts.UnageoBold};
  font-size: ${({ theme }) => theme.fonts.sizeMedium}px;
`;

export const SeeAllButton = styled.Pressable`
  flex-direction: row;
  align-items: center;
  gap: 8px;
`;

export const SeeAllLabel = styled.Text`
  color: ${({ theme }) => theme.colors.textPrimary};
  font-family: ${({ theme }) => theme.fonts.UnageoRegular};
  font-size: ${({ theme }) => theme.fonts.sizeTiny}px;
`;

export const List = styled.FlatList`
  flex-grow: 0;
`;
