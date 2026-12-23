import { IconBase } from "@/components/Icon";
import React from "react";
import Svg, { Path } from "react-native-svg";

/** Taça de drink. */
const BarIcon = ({ size = 18, color = "white" }: IconBase) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M4.2 3H19.8C20.6 3 21.05 3.93 20.55 4.55L13.25 13.6V19.5H16.5C17.05 19.5 17.5 19.95 17.5 20.5C17.5 21.05 17.05 21.5 16.5 21.5H7.5C6.95 21.5 6.5 21.05 6.5 20.5C6.5 19.95 6.95 19.5 7.5 19.5H10.75V13.6L3.45 4.55C2.95 3.93 3.4 3 4.2 3ZM7.55 7H16.45L17.95 5H6.05L7.55 7Z"
        fillRule="evenodd"
        clipRule="evenodd"
        fill={color}
      />
    </Svg>
  );
};

export default BarIcon;
