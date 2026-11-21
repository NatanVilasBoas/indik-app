import { Store } from "@/shared/interfaces/store";
import React from "react";
import { ListRenderItemInfo, useWindowDimensions } from "react-native";
import Card from "../Card";
import { ScrollContainer } from "./styles";

interface CarouselProps {
  data: Store[];
}

const Carousel = ({ data }: CarouselProps) => {
  const { width: screenWidth } = useWindowDimensions();
  const cardWidth = Math.min(screenWidth - 32, 560);
  const cardHeight = cardWidth / 1.5;
  const renderItem = ({ item }: ListRenderItemInfo<Store>) => {
    return <Card store={item} />;
  };

  return (
    <ScrollContainer
      horizontal
      showsHorizontalScrollIndicator={false}
      data={data}
      style={{ width: "100%", height: cardHeight }}
      renderItem={(renderedItem) =>
        renderItem(renderedItem as ListRenderItemInfo<Store>)
      }
      keyExtractor={(item) => (item as Store).id.toString()}
    />
  );
};

export default Carousel;
