import { IconBase } from "@/components/Icon";
import React from "react";
import Svg, { Path } from "react-native-svg";

const PlusIcon = ({ color = "black", size }: IconBase) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 10 10" fill="none">
      <Path
        d="M4.75 0.75V8.75M8.75 4.75H0.75"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="square"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export default PlusIcon;
