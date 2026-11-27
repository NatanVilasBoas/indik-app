import type { IconName } from "@/components/Icon";
import type { ImageProps } from "expo-image";

export interface Category {
  id: string;
  label: string;
  /** Foto de fundo do card. */
  image: ImageProps["source"];
  /** Ícone do registro de ícones. */
  icon: IconName;
  /** Tamanho do ícone. Padrão: 32. */
  iconSize?: number;
}
