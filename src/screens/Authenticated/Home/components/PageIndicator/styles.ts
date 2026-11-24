import Animated from "react-native-reanimated";
import { styled } from "styled-components/native";

export const Container = styled.View`
  flex-direction: row;
  align-items: center;
  align-self: center;
  gap: 4px;
  padding: 4px;
  border-radius: 4px;
  background-color: rgba(0, 0, 0, 0.25);
`;

export const Dot = styled(Animated.View)<{ $active: boolean }>`
  height: 6px;
  border-radius: 2px;
  background-color: ${({ theme, $active }) =>
    $active ? theme.palette.white : "rgba(0, 0, 0, 0.5)"};
`;
