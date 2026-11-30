import { IconBase } from "@/components/Icon";
import React from "react";
import Svg, { Path } from "react-native-svg";

const UserIcon = ({ size = 24, color = "black", strokeWidth }: IconBase) => {
  const stroke = Number(strokeWidth) > 1 ? strokeWidth : 1.5;

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M6.578 15.482C5.163 16.324 1.454 18.044 3.713 20.197C4.816 21.248 6.045 22 7.59 22H16.41C17.955 22 19.184 21.248 20.287 20.197C22.546 18.044 18.837 16.324 17.422 15.482C14.104 13.506 9.896 13.506 6.578 15.482Z"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M16.5 6.5C16.5 8.985 14.485 11 12 11C9.515 11 7.5 8.985 7.5 6.5C7.5 4.015 9.515 2 12 2C14.485 2 16.5 4.015 16.5 6.5Z"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export default UserIcon;
