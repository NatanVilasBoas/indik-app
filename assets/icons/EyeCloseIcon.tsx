import { IconBase } from "@/components/Icon";
import React from "react";
import Svg, { Path } from "react-native-svg";

const EyeCloseIcon = ({ color = "black", size }: IconBase) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 22 10" fill="none">
      <Path
        d="M20.7485 0.5C20.7485 0.5 16.7485 6.5 10.7485 6.5C4.74854 6.5 0.748535 0.5 0.748535 0.5M13.7485 6L15.2485 8.5M18.7485 3.5L20.7485 5.5M0.748535 5.5L2.74854 3.5M7.74854 6L6.24854 8.5"
        stroke={color}
        strokeWidth="1.8"
      />
    </Svg>
  );
};

export default EyeCloseIcon;
