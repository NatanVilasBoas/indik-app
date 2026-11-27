import { Store } from "@/shared/interfaces/store";
import React, { useCallback, useState } from "react";
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  useWindowDimensions,
} from "react-native";
import Card from "../Card";
import PageIndicator from "../PageIndicator";
import { Container, ScrollContainer } from "./styles";

interface CarouselProps {
  data: Store[];
}

const CARD_HORIZONTAL_MARGIN = 16;

const Carousel = ({ data }: CarouselProps) => {
  const { width: screenWidth } = useWindowDimensions();
  const [activeIndex, setActiveIndex] = useState(0);

  const cardWidth = Math.min(screenWidth - CARD_HORIZONTAL_MARGIN * 2, 560);
  const cardHeight = cardWidth / 1.5;
  const itemWidth = cardWidth + CARD_HORIZONTAL_MARGIN * 2;

  const handleScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const index = Math.round(event.nativeEvent.contentOffset.x / itemWidth);
      const clampedIndex = Math.max(0, Math.min(index, data.length - 1));
      setActiveIndex((current) =>
        current === clampedIndex ? current : clampedIndex,
      );
    },
    [data.length, itemWidth],
  );

  return (
    <Container>
      <ScrollContainer
        horizontal
        showsHorizontalScrollIndicator={false}
        data={data}
        style={{ width: "100%", height: cardHeight }}
        snapToInterval={itemWidth}
        decelerationRate="fast"
        disableIntervalMomentum
        onScroll={handleScroll}
        scrollEventThrottle={16}
        renderItem={({ item }) => <Card store={item as Store} />}
        keyExtractor={(item) => (item as Store).id.toString()}
      />
      <PageIndicator total={data.length} activeIndex={activeIndex} />
    </Container>
  );
};

export default Carousel;
