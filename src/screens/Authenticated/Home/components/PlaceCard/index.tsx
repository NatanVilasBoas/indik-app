import Icon from "@/components/Icon";
import { Store } from "@/shared/interfaces/store";
import { formatPrice } from "@/shared/utils/formatters";
import React from "react";
import {
  Address,
  Container,
  DistanceBadge,
  DistanceLabel,
  FavoriteButton,
  ImageContainer,
  ImageOverlay,
  Info,
  LocationRow,
  Name,
  Photo,
  Price,
} from "./styles";

interface PlaceCardProps {
  store: Store;
  onPress?: (store: Store) => void;
  onPressFavorite?: (store: Store) => void;
}

const PlaceCard = ({ store, onPress, onPressFavorite }: PlaceCardProps) => {
  const priceRange = `R$ ${formatPrice(store.minValue)}-${formatPrice(store.maxValue)}`;

  return (
    <Container
      onPress={() => onPress?.(store)}
      accessibilityRole="button"
      accessibilityLabel={store.name}
    >
      <ImageContainer>
        <Photo source={{ uri: store.image }} contentFit="cover" />
        <ImageOverlay>
          <DistanceBadge>
            <DistanceLabel>{store.distance}</DistanceLabel>
          </DistanceBadge>
          <FavoriteButton
            onPress={() => onPressFavorite?.(store)}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={`Favoritar ${store.name}`}
          >
            <Icon name="heartOutline" color="white" size={10} />
          </FavoriteButton>
        </ImageOverlay>
      </ImageContainer>
      <Info>
        <Name numberOfLines={2}>{store.name}</Name>
        <Price numberOfLines={1}>{priceRange}</Price>
        <LocationRow>
          <Icon name="pin" color="textSubtle" size={9} />
          <Address numberOfLines={1}>{store.address}</Address>
        </LocationRow>
      </Info>
    </Container>
  );
};

export default PlaceCard;
