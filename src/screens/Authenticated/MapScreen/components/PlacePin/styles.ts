import { styled } from "styled-components/native";

export const ICON_SIZE = 36;
const TAIL_SIZE = 10;

export const Container = styled.Pressable`
  align-items: center;
  /* Espaço para a sombra não ser cortada. */
  padding: 4px 4px 0;
`;

export const Row = styled.View`
  flex-direction: row;
  align-items: center;
`;

export const IconCircle = styled.View<{ $color: string }>`
  width: ${ICON_SIZE}px;
  height: ${ICON_SIZE}px;
  border-radius: ${ICON_SIZE / 2}px;
  align-items: center;
  justify-content: center;
  background-color: ${({ $color }) => $color};
  border-width: 2px;
  border-color: ${({ theme }) => theme.map.pinBackground};
  /* Fica por cima do balão, como no Figma. */
  z-index: 1;
  margin-right: -${ICON_SIZE / 2}px;
`;

export const Bubble = styled.View<{ $selected: boolean }>`
  padding: 5px 10px 5px ${ICON_SIZE / 2 + 6}px;
  border-radius: 14px;
  max-width: 150px;
  background-color: ${({ theme, $selected }) =>
    $selected ? theme.map.pinSelectedBackground : theme.map.pinBackground};
  shadow-color: #000;
  shadow-offset: 0px 2px;
  shadow-opacity: 0.18;
  shadow-radius: 4px;
  elevation: 4;
`;

export const TitleRow = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 2px;
`;

export const Title = styled.Text<{ $selected: boolean }>`
  font-size: 11px;
  font-family: ${({ theme }) => theme.fonts.DMSansBold};
  color: ${({ theme, $selected }) =>
    $selected ? theme.map.pinSelectedText : theme.map.pinText};
`;

export const Subtitle = styled.Text`
  font-size: 10px;
  font-family: ${({ theme }) => theme.fonts.DMSansMedium};
  color: ${({ theme }) => theme.map.pinSubtext};
`;

/** Bico do balão, apontando para o local. */
export const Tail = styled.View<{ $selected: boolean }>`
  width: ${TAIL_SIZE}px;
  height: ${TAIL_SIZE}px;
  margin-top: -${TAIL_SIZE / 2 + 1}px;
  transform: rotate(45deg);
  background-color: ${({ theme, $selected }) =>
    $selected ? theme.map.pinSelectedBackground : theme.map.pinBackground};
`;
