import type { IconName } from "@/components/Icon";
import type { PlaceCategory } from "@/shared/interfaces/place";

interface PlaceCategoryConfig {
  label: string;
  icon: IconName;
  /** Cor do círculo do pin (igual nos dois temas, como no Figma). */
  color: string;
}

export const placeCategories: Record<PlaceCategory, PlaceCategoryConfig> = {
  restaurant: { label: "Restaurante", icon: "restaurant", color: "#DC4028" },
  bar: { label: "Bar", icon: "bar", color: "#E8336F" },
  event: { label: "Eventos", icon: "event", color: "#4494DC" },
};
