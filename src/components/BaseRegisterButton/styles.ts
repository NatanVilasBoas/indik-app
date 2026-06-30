import { styled } from "styled-components/native";

interface ButtonProps {
  collapsed: boolean;
}

export const Button = styled.TouchableOpacity<ButtonProps>`
  position: absolute;

  bottom: 40px;
  right: 24px;

  width: ${({ collapsed }) => (collapsed ? "64px" : "172px")};
  height: 64px;

  border-radius: 32px;


  flex-direction: row;
  align-items: center;
  justify-content: ${({ collapsed }) =>
    collapsed ? "center" : "space-between"};

  padding-horizontal: ${({ collapsed }) => (collapsed ? "0px" : "24px")};

`;

export const ButtonText = styled.Text`
  font-family: ${({ theme }) => theme.fonts.PlusJakartaSansBold};
  font-size: 18px;
  color: #12f58a;
`;

export const IconContainer = styled.View<ButtonProps>`
  align-items: center;
  justify-content: center;
`;