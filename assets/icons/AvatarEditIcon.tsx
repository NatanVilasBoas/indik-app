import { IconBase } from "@/components/Icon";
import { useSvgId } from "@/components/Icon/IconGradient";
import React from "react";
import Svg, {
  Path,
  Rect,
  Defs,
  RadialGradient,
  LinearGradient,
  Stop,
} from "react-native-svg";

/** Avatar sem foto, com o lápis de editar. Cores fixas do Figma: não usa `color`. */
const AvatarEditIcon = ({ size = 86 }: IconBase) => {
  const id = useSvgId("avatarEditIcon");

  return (
    <Svg width={size} height={size} viewBox="0 0 86 86" fill="none">
      <Rect x="2" y="2" width="82" height="82" rx="41" fill={`url(#${id}-0)`} />
      <Rect
        x="2"
        y="2"
        width="82"
        height="82"
        rx="41"
        stroke={`url(#${id}-1)`}
        strokeOpacity="0.5"
        strokeWidth="4"
      />
      <Path
        d="M44.3266 35.8726L46.5018 38.0478M32 54H34.1972C35.9749 54 36.8638 54 37.6632 53.6685C38.4625 53.337 39.0918 52.7093 40.3488 51.4508L52.3029 39.4984C53.0934 38.7078 53.488 38.3133 53.6992 37.885C53.8971 37.4848 54 37.0444 54 36.5979C54 36.1515 53.8971 35.7111 53.6992 35.3109C53.488 34.8841 53.0934 34.4895 52.3029 33.6975C51.5108 32.9069 51.1163 32.5123 50.6894 32.3011C50.289 32.1031 49.8483 32 49.4016 32C48.9549 32 48.5142 32.1031 48.1138 32.3011C47.6884 32.5123 47.2924 32.9069 46.5004 33.6975L34.5478 45.6514C33.2907 46.9083 32.663 47.5376 32.3315 48.3355C32 49.1378 32 50.0252 32 51.8043V54Z"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="white"
      />
      <Defs>
        <RadialGradient
          id={`${id}-0`}
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(58 143) rotate(36.4248) scale(90.1027 129.542)"
        >
          <Stop offset="0.134615" stopColor="#F4FF56" />
          <Stop offset="0.266281" stopColor="#24E886" />
          <Stop offset="0.81646" />
        </RadialGradient>
        <LinearGradient
          id={`${id}-1`}
          x1="-4.10638"
          y1="48.4667"
          x2="74.4017"
          y2="67.3574"
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopOpacity="0.15" />
          <Stop offset="0.5" stopColor="white" />
          <Stop offset="1" stopOpacity="0.26" />
        </LinearGradient>
      </Defs>
    </Svg>
  );
};

export default AvatarEditIcon;
