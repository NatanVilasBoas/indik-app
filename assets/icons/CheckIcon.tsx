import { IconBase } from "@/components/Icon";
import { Path, Svg } from "react-native-svg";

export function CheckIcon({ color = "white", size = 18 }: IconBase) {
  return (
    <Svg width={size} height={size} viewBox="0 0 14 13" fill="none">
      <Path
        d="M0.513672 8.33245C0.513672 8.33245 2.91367 9.76559 4.11367 11.8682C4.11367 11.8682 7.71367 3.61816 12.5137 0.868164"
        stroke={color}
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
