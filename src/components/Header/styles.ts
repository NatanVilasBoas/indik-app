import { styled } from "styled-components/native";

export const Container = styled.View<{ $withProgress: boolean }>`
  flex-direction: row;
  align-items: center;
  gap: 24px;
  padding: ${({ $withProgress }) =>
    $withProgress ? "16px 24px 28px" : "20px"};
  justify-content: center;
  background-color: ${({ $withProgress, theme }) =>
    $withProgress ? theme.colors.backgroundSecondary : theme.colors.background};
`;

export const ProgressTrack = styled.View`
  flex: 1;
  height: 6px;
  overflow: hidden;
  border-radius: 100px;
  background-color: ${({ theme }) => theme.colors.progressTrack};
`;
