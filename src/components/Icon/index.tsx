import { GradientColors, ThemeColor } from "@/shared/theme/themes";
import { PaletteColor } from "@/shared/theme/tokens";
import { Pressable, StyleProp, View, ViewStyle } from "react-native";
import { DefaultTheme, useTheme } from "styled-components/native";
import { AppleIcon } from "../../../assets/icons/AppleIcon";
import { ArrowLeftIcon } from "../../../assets/icons/ArrowLeftIcon";
import { ArrowRightIcon } from "../../../assets/icons/ArrowRightIcon";
import BarIcon from "../../../assets/icons/BarIcon";
import BellIcon from "../../../assets/icons/BellIcon";
import BreadIcon from "../../../assets/icons/BreadIcon";
import { CheckIcon } from "../../../assets/icons/CheckIcon";
import ChevronRightIcon from "../../../assets/icons/ChevronRightIcon";
import CoffeeIcon from "../../../assets/icons/CoffeeIcon";
import CheckRoundedIcon from "../../../assets/icons/CheckRoundedIcon";
import { ClearIcon } from "../../../assets/icons/ClearIcon";
import { ErrorIcon } from "../../../assets/icons/ErrorIcon";
import EventIcon from "../../../assets/icons/EventIcon";
import EyeCloseIcon from "../../../assets/icons/EyeCloseIcon";
import EyeOpenIcon from "../../../assets/icons/EyeOpenIcon";
import FilterIcon from "../../../assets/icons/FilterIcon";
import { GoogleIcon } from "../../../assets/icons/GoogleIcon";
import HeartIcon from "../../../assets/icons/HeartIcon";
import HeartOutlineIcon from "../../../assets/icons/HeartOutlineIcon";
import HomeIcon from "../../../assets/icons/HomeIcon";
import HomeIconFill from "../../../assets/icons/HomeIconFill";
import LinkIcon from "../../../assets/icons/LinkIcon";
import LockThinIcon from "../../../assets/icons/LockThinIcon";
import { LogoTextIcon } from "../../../assets/icons/LogoTextIcon";
import { MapFillIcon } from "../../../assets/icons/MapFillIcon";
import { MapIcon } from "../../../assets/icons/MapIcon";
import PinIcon from "../../../assets/icons/PinIcon";
import PlusIcon from "../../../assets/icons/PlusIcon";
import { ProfileFillIcon } from "../../../assets/icons/ProfileFillIcon";
import { ProfileIcon } from "../../../assets/icons/ProfileIcon";
import RestaurantIcon from "../../../assets/icons/RestaurantIcon";
import SearchIcon from "../../../assets/icons/SearchIcon";
import SearchIndikaIcon from "../../../assets/icons/SearchIndikaIcon";
import SportIcon from "../../../assets/icons/SportIcon";
import StarIcon from "../../../assets/icons/StarIcon";
import CalendarLoveIcon from "../../../assets/icons/CalendarLoveIcon";
import EditIcon from "../../../assets/icons/EditIcon";
import HistoryIcon from "../../../assets/icons/HistoryIcon";
import LogoutIcon from "../../../assets/icons/LogoutIcon";
import MapSearchIcon from "../../../assets/icons/MapSearchIcon";
import QuestionIcon from "../../../assets/icons/QuestionIcon";
import ShieldIcon from "../../../assets/icons/ShieldIcon";
import UserIcon from "../../../assets/icons/UserIcon";
import AvatarEditIcon from "../../../assets/icons/AvatarEditIcon";
import CalendarIcon from "../../../assets/icons/CalendarIcon";
import SunIcon from "../../../assets/icons/SunIcon";
import TasteDrinkIcon from "../../../assets/icons/TasteDrinkIcon";
import TasteFoodIcon from "../../../assets/icons/TasteFoodIcon";
import TasteFreeTimeIcon from "../../../assets/icons/TasteFreeTimeIcon";
import TasteMusicIcon from "../../../assets/icons/TasteMusicIcon";

const iconRegistry = {
  clear: ClearIcon,
  lockThin: LockThinIcon,
  arrowRight: ArrowRightIcon,
  arrowLeft: ArrowLeftIcon,
  eyeOpen: EyeOpenIcon,
  eyeClose: EyeCloseIcon,
  search: SearchIcon,
  searchIndika: SearchIndikaIcon,
  link: LinkIcon,
  check: CheckIcon,
  checkRounded: CheckRoundedIcon,
  error: ErrorIcon,
  google: GoogleIcon,
  apple: AppleIcon,
  plus: PlusIcon,
  home: HomeIcon,
  homeFill: HomeIconFill,
  map: MapIcon,
  mapFill: MapFillIcon,
  profile: ProfileIcon,
  profileFill: ProfileFillIcon,
  logoText: LogoTextIcon,
  bell: BellIcon,
  filter: FilterIcon,
  bread: BreadIcon,
  heart: HeartIcon,
  heartOutline: HeartOutlineIcon,
  chevronRight: ChevronRightIcon,
  coffee: CoffeeIcon,
  sport: SportIcon,
  pin: PinIcon,
  restaurant: RestaurantIcon,
  bar: BarIcon,
  event: EventIcon,
  star: StarIcon,
  calendarLove: CalendarLoveIcon,
  edit: EditIcon,
  history: HistoryIcon,
  logout: LogoutIcon,
  mapSearch: MapSearchIcon,
  question: QuestionIcon,
  shield: ShieldIcon,
  user: UserIcon,
  avatarEdit: AvatarEditIcon,
  calendar: CalendarIcon,
  sun: SunIcon,
  tasteDrink: TasteDrinkIcon,
  tasteFood: TasteFoodIcon,
  tasteFreeTime: TasteFreeTimeIcon,
  tasteMusic: TasteMusicIcon,
};

export interface IconProps {
  name: IconName;
  /** Cor semântica do tema (muda com light/dark) ou cor fixa da paleta. */
  color?: ThemeColor | PaletteColor;
  size?: number;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  testID?: string;
  strokeWidth?: string | number;
  /** Pinta o ícone com gradiente no lugar de `color` (só ícones que suportam). */
  gradient?: GradientColors | null;
}

export interface IconBase {
  size?: number;
  color?: string;
  strokeWidth?: string | number;
  style?: StyleProp<ViewStyle>;
  gradient?: GradientColors;
}

type IconType = typeof iconRegistry;

const isThemeColor = (
  theme: DefaultTheme,
  color: string,
): color is ThemeColor => color in theme.colors;

const resolveIconColor = (
  theme: DefaultTheme,
  color?: ThemeColor | PaletteColor,
) => {
  if (!color) return theme.colors.icon;
  if (isThemeColor(theme, color)) return theme.colors[color] ?? theme.colors.icon;
  return theme.palette[color];
};
export type IconName = keyof IconType;

export default function Icon({
  name,
  color,
  onPress,
  size,
  style,
  testID,
  strokeWidth = 0.5,
  gradient,
}: IconProps) {
  const theme = useTheme();
  const iconColor = resolveIconColor(theme, color);
  const SVGIcon = iconRegistry[name];

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        hitSlop={10}
        testID={testID ?? "pressable-icon"}
      >
        <SVGIcon
          strokeWidth={strokeWidth}
          color={iconColor}
          size={size}
          style={style}
          gradient={gradient ?? undefined}
        />
      </Pressable>
    );
  }

  return (
    <View style={style}>
      <SVGIcon
        color={iconColor}
        size={size}
        strokeWidth={strokeWidth}
        gradient={gradient ?? undefined}
      />
    </View>
  );
}
