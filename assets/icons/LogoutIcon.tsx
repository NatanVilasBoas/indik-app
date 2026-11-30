import { IconBase } from "@/components/Icon";
import React from "react";
import Svg, { Path } from "react-native-svg";

const LogoutIcon = ({ size = 24, color = "black", strokeWidth }: IconBase) => {
  const stroke = Number(strokeWidth) > 1 ? strokeWidth : 1.5;

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M9.002 7C9.014 4.825 9.11 3.647 9.879 2.879C10.758 2 12.172 2 15 2H16C18.829 2 20.243 2 21.122 2.879C22 3.757 22 5.172 22 8V16C22 18.828 22 20.243 21.122 21.121C20.243 22 18.829 22 16 22H15C12.172 22 10.758 22 9.879 21.121C9.11 20.353 9.014 19.175 9.002 17"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M15 12H2M2 12L5.5 9M2 12L5.5 15"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export default LogoutIcon;
