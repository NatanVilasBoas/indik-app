import { useSvgId } from "@/components/Icon/IconGradient";
import type { GradientColors } from "@/shared/theme/themes";
import React from "react";
import Svg, { Defs, RadialGradient, Stop, Text } from "react-native-svg";

interface GradientTextProps {
  children: string;
  colors: GradientColors;
  fontSize: number;
  fontFamily: string;
  /** Área do texto. O texto fica centralizado nela. */
  width: number;
  height: number;
  /** Raio do gradiente radial a partir do centro. Padrão: metade da altura. */
  radius?: number;
}

/**
 * Texto curto (uma linha) pintado com gradiente radial a partir do centro.
 * Usa SVG porque o `Text` do React Native não aceita gradiente.
 */
const GradientText = ({
  children,
  colors,
  fontSize,
  fontFamily,
  width,
  height,
  radius = height / 2,
}: GradientTextProps) => {
  const id = useSvgId("text-gradient");
  const centerX = width / 2;
  const centerY = height / 2;

  return (
    <Svg width={width} height={height} accessibilityLabel={children}>
      <Defs>
        <RadialGradient
          id={id}
          cx={centerX}
          cy={centerY}
          r={radius}
          fx={centerX}
          fy={centerY}
          gradientUnits="userSpaceOnUse"
        >
          {colors.map((color, index) => (
            <Stop
              key={`${color}-${index}`}
              offset={index / (colors.length - 1)}
              stopColor={color}
            />
          ))}
        </RadialGradient>
      </Defs>
      <Text
        x={centerX}
        y={centerY}
        fill={`url(#${id})`}
        fontSize={fontSize}
        fontFamily={fontFamily}
        textAnchor="middle"
        alignmentBaseline="central"
      >
        {children}
      </Text>
    </Svg>
  );
};

export default GradientText;
