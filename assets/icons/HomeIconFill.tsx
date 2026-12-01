import { IconBase } from "@/components/Icon";
import { useIconFill } from "@/components/Icon/IconGradient";
import React from "react";
import Svg, { Path } from "react-native-svg";

const HomeIconFill = ({ color = "black", size, gradient }: IconBase) => {
  const { fill, defs } = useIconFill(
    color,
    { width: 18, height: 20 },
    gradient,
  );

  return (
    <Svg width={size} height={size} viewBox="0 0 18 20" fill="none">
      {defs}
      <Path
        d="M2.39962 20C1.07437 20 0 18.9111 0 17.5667V7.78685C0 7.04798 0.331875 6.34799 0.9 5.88688L7.50037 0.533632C7.92209 0.188729 8.45246 0 9 0C9.54754 0 10.0779 0.188729 10.4996 0.533632L17.0989 5.88688C17.6681 6.34799 18 7.04798 18 7.78685V17.5667C18 18.9111 16.9256 20 15.6004 20H11.8125H6.1875H2.39962Z"
        fill={fill}
      />
    </Svg>
  );
};

export default HomeIconFill;
