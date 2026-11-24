import React, { useEffect } from "react";
import {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { Container, Dot } from "./styles";

const DOT_SIZE = 6;
const ACTIVE_DOT_WIDTH = 19;

interface PageIndicatorProps {
  total: number;
  activeIndex: number;
}

const PageIndicatorDot = ({ active }: { active: boolean }) => {
  const progress = useSharedValue(active ? 1 : 0);

  useEffect(() => {
    progress.value = withTiming(active ? 1 : 0, { duration: 200 });
  }, [active, progress]);

  const animatedStyle = useAnimatedStyle(() => ({
    width: DOT_SIZE + (ACTIVE_DOT_WIDTH - DOT_SIZE) * progress.value,
  }));

  return <Dot $active={active} style={animatedStyle} />;
};

const PageIndicator = ({ total, activeIndex }: PageIndicatorProps) => {
  if (total <= 1) return null;

  return (
    <Container
      accessibilityRole="adjustable"
      accessibilityLabel={`Item ${activeIndex + 1} de ${total}`}
    >
      {Array.from({ length: total }, (_, index) => (
        <PageIndicatorDot key={index} active={index === activeIndex} />
      ))}
    </Container>
  );
};

export default PageIndicator;
