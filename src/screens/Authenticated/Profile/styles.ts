import { styled } from "styled-components/native";

export const Container = styled.ScrollView.attrs({
  bounces: false,
  showsVerticalScrollIndicator: false,
  contentContainerStyle: { paddingBottom: 32 },
})`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.background};
`;

export const TopSection = styled.View<{ $topInset: number }>`
  padding: ${({ theme }) =>
    theme.mode === "dark" ? "16px 12px 12px" : "16px 16px 24px"};
  padding-top: ${({ $topInset }) => $topInset + 16}px;
  margin-bottom: ${({ theme }) => (theme.mode === "dark" ? 16 : 0)}px;
  border-bottom-left-radius: ${({ theme }) =>
    theme.mode === "dark" ? 40 : 0}px;
  border-bottom-right-radius: ${({ theme }) =>
    theme.mode === "dark" ? 40 : 0}px;
  overflow: hidden;
`;

export const HeaderCard = styled.View`
  border-radius: 32px;
  overflow: hidden;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
  padding-bottom: 24px;
`;

export const HeaderTitleRow = styled.View`
  padding: 20px 20px 16px;
  border-bottom-width: 1px;
  border-bottom-color: ${({ theme }) => theme.colors.border};
`;

export const HeaderTitle = styled.Text`
  font-size: ${({ theme }) => theme.fonts.sizeLarge}px;
  font-family: ${({ theme }) => theme.fonts.DMSansSemiBold};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

export const UserInfo = styled.View`
  align-items: center;
  padding-top: 24px;
  gap: 4px;
`;

export const Avatar = styled.View`
  width: 82px;
  height: 82px;
  border-radius: 41px;
  border-width: 3px;
  border-color: ${({ theme }) => theme.colors.border};
  background-color: ${({ theme }) => theme.colors.backgroundSecondary};
  align-items: center;
  justify-content: center;
  margin-bottom: 12px;
`;

export const AvatarInitials = styled.Text`
  font-size: 28px;
  font-family: ${({ theme }) => theme.fonts.UnageoSemiBold};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

export const UserName = styled.Text`
  font-size: ${({ theme }) => theme.fonts.sizeExtraLarge}px;
  font-family: ${({ theme }) => theme.fonts.UnageoSemiBold};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

export const UserSubtitle = styled.Text`
  font-size: ${({ theme }) => theme.fonts.sizeSmall}px;
  font-family: ${({ theme }) => theme.fonts.DMSansRegular};
  color: ${({ theme }) => theme.colors.textSubtle};
`;

export const ActionsRow = styled.View`
  flex-direction: row;
  justify-content: space-around;
  padding: 24px 16px 0;
`;

export const ActionButton = styled.Pressable`
  align-items: center;
  gap: 8px;
  min-width: 80px;
`;

export const ActionIcon = styled.View`
  width: 48px;
  height: 48px;
  border-radius: 24px;
  align-items: center;
  justify-content: center;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.profileActionBorder};
  background-color: ${({ theme }) => theme.colors.profileActionBackground};
`;

export const ActionLabel = styled.Text`
  font-size: ${({ theme }) => theme.fonts.sizeSmall}px;
  font-family: ${({ theme }) => theme.fonts.DMSansRegular};
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const Content = styled.View`
  padding: 0 16px;
  gap: 16px;
`;

export const Card = styled.View`
  border-radius: 20px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
  background-color: ${({ theme }) => theme.colors.surfaceElevated};
  overflow: hidden;
`;

export const CardPressable = styled.Pressable`
  padding: 16px;
  gap: 12px;
`;

export const CardHeader = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 8px;
`;

export const CardTitle = styled.Text<{ $danger?: boolean }>`
  flex: 1;
  font-size: ${({ theme }) => theme.fonts.sizeSmall}px;
  font-family: ${({ theme }) => theme.fonts.DMSansMedium};
  color: ${({ theme, $danger }) =>
    $danger ? theme.colors.danger : theme.colors.textPrimary};
`;

export const CardDescription = styled.Text`
  font-size: ${({ theme }) => theme.fonts.sizeTiny + 1}px;
  font-family: ${({ theme }) => theme.fonts.DMSansRegular};
  color: ${({ theme }) => theme.colors.textSubtle};
`;

export const DaysRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
`;

export const DAY_ITEM_SIZE = 36;

export const DayItem = styled.View<{ $selected: boolean }>`
  width: ${DAY_ITEM_SIZE}px;
  height: ${DAY_ITEM_SIZE}px;
  border-radius: ${DAY_ITEM_SIZE / 2}px;
  align-items: center;
  justify-content: center;
  background-color: ${({ theme, $selected }) =>
    $selected
      ? theme.colors.dayItemSelectedBackground
      : theme.colors.dayItemBackground};
`;

export const DayLabel = styled.Text<{ $selected: boolean }>`
  font-size: ${({ theme }) => theme.fonts.sizeTiny}px;
  font-family: ${({ theme }) => theme.fonts.DMSansBold};
  color: ${({ theme, $selected }) =>
    $selected ? theme.colors.dayItemSelectedText : theme.colors.dayItemText};
`;

export const MenuItem = styled.Pressable<{ $withDivider: boolean }>`
  flex-direction: row;
  align-items: center;
  gap: 8px;
  height: 58px;
  padding: 0 16px;
  border-top-width: ${({ $withDivider }) => ($withDivider ? 1 : 0)}px;
  border-top-color: ${({ theme }) => theme.colors.border};
`;
