import Icon from "@/components/Icon";
import { Store } from "@/shared/interfaces/store";
import { Image } from "expo-image";
import React from "react";
import { useWindowDimensions } from "react-native";
import {
  Address,
  CardContainer,
  CardGradient,
  CategoryBadge,
  CategoryLabel,
  Content,
  FavoriteBadge,
  InfoRow,
  LocationRow,
  Price,
  StoreName,
} from "./styles";

interface CardProps {
  store: Store;
}

const Card = ({ store }: CardProps) => {
  const { width: screenWidth } = useWindowDimensions();
  const cardWidth = Math.min(screenWidth - 32, 560);
  const cardHeight = cardWidth / 1.5;
  const priceRange = `R$${formatPrice(store.minValue)}-R$${formatPrice(store.maxValue)}`;
  const location = [store.address, store.distance].filter(Boolean).join(", ");

  return (
    <CardContainer style={{ width: cardWidth, height: cardHeight }}>
      <Image
        source={{ uri: store.image }}
        contentFit="cover"
        style={{ position: "absolute", width: "100%", height: "100%" }}
        accessibilityLabel={store.name}
      />
      <CardGradient />
      <CategoryBadge>
        <CategoryLabel numberOfLines={1}>{store.category}</CategoryLabel>
        <Icon name="bread" color="warning" size={18} />
      </CategoryBadge>
      <FavoriteBadge
        accessible
        accessibilityRole="image"
        accessibilityLabel={`Favorito: ${store.name}`}
      >
        <Icon name="heart" color="error" size={18} />
      </FavoriteBadge>
      <Content>
        <InfoRow>
          <StoreName numberOfLines={1}>{store.name}</StoreName>
          <Price numberOfLines={1}>{priceRange}</Price>
        </InfoRow>
        <LocationRow>
          <Icon name="pin" color="white" size={10} />
          <Address numberOfLines={1}>{location}</Address>
        </LocationRow>
      </Content>
    </CardContainer>
  );
};

const formatPrice = (value: number) =>
  new Intl.NumberFormat("pt-BR", {
    maximumFractionDigits: 0,
  }).format(Math.floor(value));

export default Card;
