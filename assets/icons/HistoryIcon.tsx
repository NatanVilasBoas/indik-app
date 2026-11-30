import { IconBase } from "@/components/Icon";
import React from "react";
import Svg, { Path } from "react-native-svg";

const HistoryIcon = ({ size = 24, color = "black", strokeWidth }: IconBase) => {
  const stroke = Number(strokeWidth) > 1 ? strokeWidth : 1.5;

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 8V12L14 14"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M5.6 5.6L4 4M5.6 5.6C7.238 3.988 9.497 3 12 3C16.971 3 21 7.029 21 12C21 16.971 16.971 21 12 21C7.029 21 3 16.971 3 12M5.6 5.6L4 8.5M5.6 5.6L8.5 4.5"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export default HistoryIcon;
