import { IconBase } from "@/components/Icon";
import React from "react";
import Svg, { Path } from "react-native-svg";

const QuestionIcon = ({ size = 24, color = "black", strokeWidth }: IconBase) => {
  const stroke = Number(strokeWidth) > 1 ? strokeWidth : 1.5;

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M22 12C22 6.477 17.523 2 12 2C6.477 2 2 6.477 2 12C2 17.523 6.477 22 12 22C17.523 22 22 17.523 22 12Z"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M10 9C10 7.895 10.895 7 12 7C13.105 7 14 7.895 14 9C14 9.398 13.884 9.769 13.683 10.081C13.085 11.008 12 11.895 12 13V13.5M11.992 17H12.001"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export default QuestionIcon;
