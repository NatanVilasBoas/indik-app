import { styled } from "styled-components/native";

export const Container = styled.View<{ $withProgress: boolean }>`
  flex-direction: row;
  align-items: center;
  gap: 24px;
  padding: ${({ $withProgress }) =>
    $withProgress ? "16px 24px 28px" : "20px"};
  justify-content: center;
  background-color: ${({ $withProgress, theme }) =>
    $withProgress ? theme.colors.greyLight2 : theme.colors.white};
`;

export const ProgressTrack = styled.View`
  flex: 1;
  height: 10px;
  overflow: hidden;
  border-radius: 100px;
  background-color: ${({ theme }) => theme.colors.greyLight};
`;

export const ProgressFill = styled.View<{ $progress: number }>`
  width: ${({ $progress }) => `${Math.min(Math.max($progress, 0), 1) * 100}%`};
  height: 100%;
  border-radius: 100px;
  background-color: ${({ theme }) => theme.colors.primary};
`;
