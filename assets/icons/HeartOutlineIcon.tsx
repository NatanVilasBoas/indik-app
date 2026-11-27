import { IconBase } from "@/components/Icon";
import React from "react";
import Svg, { Path } from "react-native-svg";

const HeartOutlineIcon = ({ size = 10, color = "white" }: IconBase) => {
  return (
    <Svg width={size} height={(size * 8) / 10} viewBox="5.5 6.5 11 9" fill="none">
      <Path
        d="M11 15C11 15 6 12.176 6 9.44444C6 8.09422 7.053 7 8.5 7C9.25 7 10 7.23556 11 8.17689C12 7.23467 12.75 7 13.5 7C14.947 7 16 8.09422 16 9.44444C16 12.176 11 15 11 15Z"
        stroke={color}
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export default HeartOutlineIcon;
