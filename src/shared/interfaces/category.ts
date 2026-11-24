import type { IconName } from "@/components/Icon";
import type { ImageSourcePropType } from "react-native";

export interface Category {
  id: string;
  label: string;
  /** Foto de fundo do card. */
  image: ImageSourcePropType;
  /** Ícone do registro de ícones. */
  icon: IconName;
  /** Tamanho do ícone. Padrão: 32. */
  iconSize?: number;
}
