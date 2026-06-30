import React from "react";
import { TouchableOpacityProps } from "react-native";
import { Button, IconContainer } from "./styles";

import ArrowRightSvg from "../../../assets/icons/continue_arrow_icon.svg";
import ContinueSvg from "../../../assets/icons/continue_button.svg";

interface BaseRegisterButtonProps extends TouchableOpacityProps {
  collapsed?: boolean;
}

export default function BaseRegisterButton({
  collapsed = false,
  ...props
}: BaseRegisterButtonProps) {
  return (
    <Button collapsed={collapsed} {...props}>
      <IconContainer collapsed={collapsed}>
        {collapsed ? (
          <ArrowRightSvg width={22} height={22} />
        ) : (
          <ContinueSvg/>
        )}
      </IconContainer>
    </Button>
  );
}