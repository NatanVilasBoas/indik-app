import { IconBase } from "@/components/Icon";
import React from "react";
import Svg, { Path } from "react-native-svg";

const ChevronRightIcon = ({ size = 8, color = "black" }: IconBase) => {
  return (
    <Svg width={size / 2} height={size} viewBox="0 0 4 8" fill="none">
      <Path
        d="M0.5 7.5C0.5 7.5 3.5 4.92226 3.5 4C3.5 3.07776 0.5 0.5 0.5 0.5"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export default ChevronRightIcon;
