import type { GradientColors } from "@/shared/theme/themes";
import React, { useId } from "react";
import { Defs, LinearGradient, Stop } from "react-native-svg";

/**
 * Gera um id seguro para `url(#id)` no SVG.
 * O `useId` do React tem ":" e o SVG não aceita isso em referências.
 */
export const useSvgId = (prefix: string) =>
  `${prefix}-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

/** Tamanho do `viewBox` do ícone, para o gradiente cobrir o ícone inteiro. */
export interface IconViewBox {
  width: number;
  height: number;
}

interface IconGradientProps {
  id: string;
  colors: GradientColors;
  viewBox: IconViewBox;
}

/**
 * Gradiente diagonal dos ícones: primeira cor no canto de cima à direita,
 * última no canto de baixo à esquerda (padrão da tab bar no Figma).
 * Deve ficar dentro do `<Svg>` do ícone.
 */
export const IconGradientDefs = ({
  id,
  colors,
  viewBox,
}: IconGradientProps) => (
  <Defs>
    <LinearGradient
      id={id}
      x1={viewBox.width}
      y1={0}
      x2={0}
      y2={viewBox.height}
      gradientUnits="userSpaceOnUse"
    >
      {colors.map((color, index) => (
        <Stop
          key={`${color}-${index}`}
          offset={index / (colors.length - 1)}
          stopColor={color}
        />
      ))}
    </LinearGradient>
  </Defs>
);

/** Devolve o `fill` do ícone: gradiente (se houver) ou cor sólida. */
export const useIconFill = (
  color: string,
  viewBox: IconViewBox,
  gradient?: GradientColors,
) => {
  const id = useSvgId("icon-gradient");

  return {
    fill: gradient ? `url(#${id})` : color,
    defs: gradient ? (
      <IconGradientDefs id={id} colors={gradient} viewBox={viewBox} />
    ) : null,
  };
};
