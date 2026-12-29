import { IconBase } from "@/components/Icon";
import React from "react";
import Svg, { Path } from "react-native-svg";

const SunIcon = ({ size = 24, color = "black", strokeWidth }: IconBase) => {
  const stroke = Number(strokeWidth) > 1 ? strokeWidth : 1.5;

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M17 12C17 14.761 14.761 17 12 17C9.239 17 7 14.761 7 12C7 9.239 9.239 7 12 7C14.761 7 17 9.239 17 12Z"
        stroke={color}
        strokeWidth={stroke}
      />
      <Path
        d="M12 2V3.5M12 20.5V22M22 12H20.5M3.5 12H2M19.071 4.929L18.01 5.99M5.99 18.01L4.929 19.071M19.071 19.071L18.01 18.01M5.99 5.99L4.929 4.929"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
      />
    </Svg>
  );
};

export default SunIcon;
