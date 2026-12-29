import { styled } from "styled-components/native";

export const Container = styled.View`
  padding: 12px;
  border-bottom-width: 1px;
  border-bottom-color: ${({ theme }) => theme.colors.border};
`;

export const Header = styled.Pressable`
  flex-direction: row;
  align-items: flex-start;
  gap: 8px;
`;

export const Texts = styled.View`
  flex: 1;
  gap: 4px;
  padding: 4px 0;
`;

export const Title = styled.Text`
  font-size: ${({ theme }) => theme.fonts.sizeSmall}px;
  font-family: ${({ theme }) => theme.fonts.DMSansMedium};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

export const Description = styled.Text`
  font-size: ${({ theme }) => theme.fonts.sizeTiny}px;
  line-height: 14px;
  font-family: ${({ theme }) => theme.fonts.DMSansRegular};
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const Chevron = styled.View<{ $expanded: boolean }>`
  width: 24px;
  height: 24px;
  align-items: center;
  justify-content: center;
  transform: rotate(${({ $expanded }) => ($expanded ? "90deg" : "0deg")});
`;

export const Options = styled.View`
  flex-direction: row;
  flex-wrap: wrap;
  gap: 10px;
  padding-top: 12px;
`;
