import { IconProps } from "@/components/Icon";
import React from "react";
import Svg, { Path } from "react-native-svg";

const HeartIcon = ({ size = 18, color = "white" }: IconProps) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 12 10" fill="none">
      <Path
        d="M6 10C6 10 0 6.47 0 3.05556C0 1.36778 1.2636 0 3 0C3.9 0 4.8 0.294445 6 1.47111C7.2 0.293334 8.1 0 9 0C10.7364 0 12 1.36778 12 3.05556C12 6.47 6 10 6 10Z"
        fill={color}
      />
    </Svg>
  );
};

export default HeartIcon;
