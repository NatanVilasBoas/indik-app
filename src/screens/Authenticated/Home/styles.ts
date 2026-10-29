import { styled } from "styled-components/native";

export const Container = styled.ScrollView.attrs({
  contentContainerStyle: {
    flex: 1,
  },
})``;

export const TopContent = styled.View`
  justify-content: space-between;
  align-items: center;
`;

export const BottomBackground = styled.View`
  position: absolute;
  bottom: 0;
  background-color: ${({ theme }) => theme.colors.white};
  height: 35%;
  width: 100%;
`;
