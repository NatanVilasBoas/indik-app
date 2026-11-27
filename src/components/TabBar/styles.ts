import { PlatformPressable } from "expo-router/react-navigation";
import { styled } from "styled-components/native";

export const CustomTabBar = styled.View`
  flex-direction: row;
  justify-content: space-around;
  background-color: ${({ theme }) => theme.colors.tabBarBackground};
  align-items: center;
  height: 64px;
  border-top-width: 2px;
  border-top-color: ${({ theme }) => theme.colors.tabBarBorder};
`;

export const CustomTabBarItem = styled(PlatformPressable)`
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 54px;
  border-radius: 16px;
  background-color: ${({ theme, accessibilityState }) =>
    accessibilityState?.selected ? theme.colors.tabBarActiveBackground : "transparent"};
`;

export const CustomTabBarLabel = styled.Text`
  font-size: ${({ theme }) => theme.fonts.sizeSmall}px;
  font-family: ${({ theme }) => theme.fonts.DMSansMedium};
  color: ${({ theme, accessibilityState }) =>
    accessibilityState?.selected
      ? theme.colors.tabBarActive
      : theme.colors.tabBarInactive};
  margin-top: 4px;
`;
