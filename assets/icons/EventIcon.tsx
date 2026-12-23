import { IconBase } from "@/components/Icon";
import React from "react";
import Svg, { Path } from "react-native-svg";

/** Ingresso. */
const EventIcon = ({ size = 18, color = "white" }: IconBase) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M2 7C2 5.9 2.9 5 4 5H20C21.1 5 22 5.9 22 7V9.25C22 9.66 21.66 10 21.25 10C20.28 10 19.5 10.9 19.5 12C19.5 13.1 20.28 14 21.25 14C21.66 14 22 14.34 22 14.75V17C22 18.1 21.1 19 20 19H4C2.9 19 2 18.1 2 17V14.75C2 14.34 2.34 14 2.75 14C3.72 14 4.5 13.1 4.5 12C4.5 10.9 3.72 10 2.75 10C2.34 10 2 9.66 2 9.25V7ZM15 8C15 7.45 14.55 7 14 7C13.45 7 13 7.45 13 8V9C13 9.55 13.45 10 14 10C14.55 10 15 9.55 15 9V8ZM15 15C15 14.45 14.55 14 14 14C13.45 14 13 14.45 13 15V16C13 16.55 13.45 17 14 17C14.55 17 15 16.55 15 16V15ZM14 10.75C14.55 10.75 15 11.2 15 11.75V12.25C15 12.8 14.55 13.25 14 13.25C13.45 13.25 13 12.8 13 12.25V11.75C13 11.2 13.45 10.75 14 10.75Z"
        fillRule="evenodd"
        clipRule="evenodd"
        fill={color}
      />
    </Svg>
  );
};

export default EventIcon;
