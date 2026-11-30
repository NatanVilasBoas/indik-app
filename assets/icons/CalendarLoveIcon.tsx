import { IconBase } from "@/components/Icon";
import React from "react";
import Svg, { Path } from "react-native-svg";

const CalendarLoveIcon = ({ size = 24, color = "black", strokeWidth }: IconBase) => {
  const stroke = Number(strokeWidth) > 1 ? strokeWidth : 1.5;

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M16 2V6M8 2V6M3 10H21M13 22H9C5.229 22 3.343 22 2.172 20.828C1 19.657 1 17.771 1 14V12C1 8.229 1 6.343 2.172 5.172C3.343 4 5.229 4 9 4H15C18.771 4 20.657 4 21.828 5.172C23 6.343 23 8.229 23 12V13"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M18.5 22C18.5 22 15 19.8 15 17.6C15 16.6 15.7 15.8 16.7 15.8C17.4 15.8 18 16.1 18.5 16.7C19 16.1 19.6 15.8 20.3 15.8C21.3 15.8 22 16.6 22 17.6C22 19.8 18.5 22 18.5 22Z"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export default CalendarLoveIcon;
