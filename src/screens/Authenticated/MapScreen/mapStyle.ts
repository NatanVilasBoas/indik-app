import type { Map } from "@maplibre/maplibre-react-native";
import type { MapColors } from "@/shared/theme/themes";
import type { ComponentProps } from "react";

/** Estilo do MapLibre (Style Spec v8), tirado do tipo da prop `mapStyle`. */
type StyleSpecification = Exclude<
  ComponentProps<typeof Map>["mapStyle"],
  string
>;

/**
 * Estilo do mapa com as cores do tema.
 *
 * TODO: desenhar ruas, parques e água quando o provedor do mapa for definido.
 * Até lá só pinta o fundo, sem chamada de rede. As cores do Figma já estão
 * em `theme.map`.
 */
export const buildMapStyle = (colors: MapColors): StyleSpecification => ({
  version: 8,
  name: "Indika",
  sources: {},
  layers: [
    {
      id: "background",
      type: "background",
      paint: { "background-color": colors.background },
    },
  ],
});
