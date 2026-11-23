import { styled } from "styled-components/native";

interface ContainerProps {
  selected?: boolean;
}

export const Container = styled.TouchableOpacity.attrs<ContainerProps>({
  activeOpacity: 0.7,
})`
  background-color: ${({ theme, selected }) =>
    selected ? theme.colors.chipSelectedBackground : "transparent"};
  padding: 6px 16px;
  border-radius: 100px;
  border: 1.6px solid
    ${({ theme, selected }) =>
      selected ? theme.colors.chipSelectedBorder : theme.colors.chipBorder};
  flex-direction: row;
  align-items: center;
  gap: 8px;
`;

export const Label = styled.Text<ContainerProps>`
  color: ${({ theme, selected }) =>
    selected ? theme.colors.chipSelectedText : theme.colors.chipText};
  font-family: ${({ theme }) => theme.fonts.UnageoMedium};
  font-size: ${({ theme }) => theme.fonts.sizeSmall}px;
`;
