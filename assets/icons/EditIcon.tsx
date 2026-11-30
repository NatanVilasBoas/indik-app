import { IconBase } from "@/components/Icon";
import React from "react";
import Svg, { Path } from "react-native-svg";

const EditIcon = ({ size = 24, color = "black", strokeWidth }: IconBase) => {
  const stroke = Number(strokeWidth) > 1 ? strokeWidth : 1.5;

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M16.214 4.982L17.616 3.581C18.39 2.806 19.645 2.806 20.419 3.581C21.194 4.355 21.194 5.61 20.419 6.384L19.018 7.786M16.214 4.982L10.98 10.216C9.935 11.262 9.412 11.784 9.056 12.421C8.7 13.058 8.342 14.561 8 16C9.439 15.658 10.942 15.3 11.579 14.944C12.216 14.588 12.738 14.065 13.784 13.02L19.018 7.786M16.214 4.982L19.018 7.786"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M21 12C21 16.243 21 18.364 19.682 19.682C18.364 21 16.243 21 12 21C7.757 21 5.636 21 4.318 19.682C3 18.364 3 16.243 3 12C3 7.757 3 5.636 4.318 4.318C5.636 3 7.757 3 12 3"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export default EditIcon;
