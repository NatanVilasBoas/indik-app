import { IconBase } from "@/components/Icon";
import { Path, Svg } from "react-native-svg";

export function ErrorIcon({ color = "white", size = 18 }: IconBase) {
  return (
    <Svg width={size} height={size} viewBox="0 0 14 14" fill="none">
      <Path
        d="M13 1L7 7M7 7L1 13M7 7L13 13M7 7L1 1"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
