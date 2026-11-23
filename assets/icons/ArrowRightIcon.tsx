import { IconBase } from "@/components/Icon";
import { Path, Svg } from "react-native-svg";

export function ArrowRightIcon({ color = "black", size = 18 }: IconBase) {
  return (
    <Svg width={size} height={size} viewBox="0 0 16 14" fill="none">
      <Path
        d="M14.5 7.00006H1M9 13.0001C9 13.0001 15 8.58106 15 7.00006C15 5.41906 9 1.00006 9 1.00006"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
