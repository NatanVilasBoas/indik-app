import { IconBase } from "@/components/Icon";
import React from "react";
import Svg, { Path } from "react-native-svg";

const ShieldIcon = ({ size = 24, color = "black", strokeWidth }: IconBase) => {
  const stroke = Number(strokeWidth) > 1 ? strokeWidth : 1.5;

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M21 11.183V8.28C21 6.64 21 5.82 20.596 5.285C20.192 4.75 19.278 4.49 17.451 3.971C16.202 3.616 15.102 3.188 14.222 2.798C13.023 2.266 12.424 2 12 2C11.576 2 10.977 2.266 9.778 2.798C8.898 3.188 7.798 3.616 6.549 3.971C4.722 4.49 3.808 4.75 3.404 5.285C3 5.82 3 6.64 3 8.28V11.183C3 16.808 8.063 20.183 10.594 21.519C11.201 21.84 11.505 22 12 22C12.495 22 12.799 21.84 13.406 21.519C15.937 20.183 21 16.808 21 11.183Z"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M9 11.5L11 13.5L15 9.5"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export default ShieldIcon;
