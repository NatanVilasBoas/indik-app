import { IconBase } from "@/components/Icon";
import React from "react";
import Svg, { Path } from "react-native-svg";

/** Calendário dos campos de data. */
const CalendarIcon = ({ size = 20, color = "black" }: IconBase) => {
  return (
    <Svg width={size} height={size} viewBox="14 14 20 20" fill="none">
      <Path
        d="M27.5556 15V18.6M20.4444 15V18.6M16 22.2H32M24.8889 16.8H23.1111C19.7591 16.8 18.0827 16.8 17.0418 17.8548C16.0009 18.9096 16 20.6061 16 24V25.8C16 29.1939 16 30.8913 17.0418 31.9452C18.0836 32.9991 19.7591 33 23.1111 33H24.8889C28.2409 33 29.9173 33 30.9582 31.9452C31.9991 30.8904 32 29.1939 32 25.8V24C32 20.6061 32 18.9087 30.9582 17.8548C29.9164 16.8009 28.2409 16.8 24.8889 16.8Z"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke={color}
      />
    </Svg>
  );
};

export default CalendarIcon;
