import { styled } from "styled-components/native";

export const Container = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.surface};
`;

export const Title = styled.Text`
  font-family: ${({ theme }) => theme.fonts.UnageoRegular};
  font-size: 24px;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

export const TitleBold = styled.Text`
  font-family: ${({ theme }) => theme.fonts.UnageoBold};
  margin-bottom: 12px;
`;

export const InputContainer = styled.View`
  margin-top: 34px;
`;

export const RequiredContainer = styled.View`
  margin-top: 16px;
`;

export const RequiredText = styled.Text`
  font-family: ${({ theme }) => theme.fonts.PlusJakartaSansRegular};
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

export const RequiredTextBold = styled.Text`
  font-family: ${({ theme }) => theme.fonts.PlusJakartaSansSemiBold};
`;

export const StrengthBar = styled.View`
  flex-direction: row;
  gap: 4px;
  margin-top: 12px;
  justify-content: center;
  align-items: center;
`;

export const StrengthSegment = styled.View<{
  $active: boolean;
  $strength: "weak" | "medium" | "strong";
}>`
  flex: 1;
  height: 5px;
  border-radius: 999px;
  background-color: ${({ theme, $active, $strength }) => {
    if (!$active) return theme.colors.progressTrack;

    if ($strength === "weak") return theme.palette.error2;
    if ($strength === "medium") return theme.palette.warning;

    return theme.colors.strengthStrong;
  }};
`;

export const StrengthLabel = styled.Text<{
  $strength: "weak" | "medium" | "strong";
}>`
  margin-left: 4px;
  font-family: ${({ theme }) => theme.fonts.PlusJakartaSansSemiBold};
  font-size: 10px;
  color: ${({ theme, $strength }) => {
    if ($strength === "weak") return theme.palette.error2;
    if ($strength === "medium") return theme.palette.warning;

    return theme.colors.strengthStrong;
  }};
`;
