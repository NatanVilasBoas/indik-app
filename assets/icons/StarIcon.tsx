import { IconBase } from "@/components/Icon";
import React from "react";
import Svg, { Path } from "react-native-svg";

const StarIcon = ({ size = 10, color = "black" }: IconBase) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 2.5L14.94 8.46L21.5 9.42L16.75 14.05L17.87 20.59L12 17.5L6.13 20.59L7.25 14.05L2.5 9.42L9.06 8.46L12 2.5Z"
        fill={color}
        stroke={color}
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export default StarIcon;
