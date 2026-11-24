import { Image } from "expo-image";
import { styled } from "styled-components/native";

export const Container = styled.TouchableOpacity.attrs({
  activeOpacity: 0.8,
})`
  width: 101px;
  height: 73px;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 8px 0;
  overflow: hidden;
  border-radius: 8px;
  background-color: #312f2e;
`;

export const Background = styled(Image)`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  opacity: 0.25;
`;

export const Label = styled.Text`
  color: ${({ theme }) => theme.palette.white};
  font-family: ${({ theme }) => theme.fonts.UnageoSemiBold};
  font-size: ${({ theme }) => theme.fonts.sizeTiny}px;
`;
