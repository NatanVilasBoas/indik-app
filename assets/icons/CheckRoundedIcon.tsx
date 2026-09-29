import { IconBase } from "@/components/Icon";
import { Path, Svg } from "react-native-svg";

export default function CheckRoundedIcon({
  size = 18,
  color = "white",
}: IconBase) {
  return (
    <Svg width={size} height={size} viewBox="0 0 8 6" fill="none">
      <Path
        d="M7.16667 0.5L2.58333 5.08333L0.5 3"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
