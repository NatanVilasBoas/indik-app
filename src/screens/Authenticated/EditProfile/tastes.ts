import type { IconName } from "@/components/Icon";
import drinkOptions from "@/shared/mocks/drink-taste-options.json";
import foodOptions from "@/shared/mocks/food-taste-options.json";
import freeTimeOptions from "@/shared/mocks/freetime-taste-options.json";
import musicOptions from "@/shared/mocks/music-taste-options.json";
import type { ThemeColor } from "@/shared/theme/themes";
import type { PreferencesState } from "@/store/types";

export interface TasteOption {
  id: number;
  name: string;
  value: string;
}

export interface Taste {
  key: keyof PreferencesState;
  label: string;
  icon: IconName;
  /** Cor do traço do ícone. Sem ela, o ícone usa só cores fixas. */
  iconColor?: ThemeColor;
  options: TasteOption[];
}

/** Gostos na ordem do Figma, com as mesmas opções do cadastro. */
export const tastes: Taste[] = [
  {
    key: "drinks",
    label: "Bebidas favoritas",
    icon: "tasteDrink",
    options: drinkOptions.options,
  },
  {
    key: "freeTime",
    label: "Tempo livre",
    icon: "tasteFreeTime",
    iconColor: "tasteFreeTimeStroke",
    options: freeTimeOptions.options,
  },
  {
    key: "music",
    label: "Estilos musicais",
    icon: "tasteMusic",
    iconColor: "tasteMusicStroke",
    options: musicOptions.options,
  },
  {
    key: "foods",
    label: "Comidas favoritas",
    icon: "tasteFood",
    iconColor: "tasteFoodStroke",
    options: foodOptions.options,
  },
];
