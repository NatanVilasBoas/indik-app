import Icon from "@/components/Icon";
import type { Place } from "@/shared/interfaces/place";
import React, { memo } from "react";
import { placeCategories } from "../../placeCategories";
import {
  Bubble,
  Container,
  IconCircle,
  Row,
  Subtitle,
  Tail,
  Title,
  TitleRow,
} from "./styles";

interface PlacePinProps {
  place: Place;
  selected?: boolean;
  onPress?: (place: Place) => void;
}

const formatPrice = ({ min, max }: NonNullable<Place["priceRange"]>) =>
  `R$ ${min}-${max}`;

/**
 * Pin de local no mapa (Figma: círculo da categoria + balão com nota e preço).
 * Sem nota, mostra o nome do local.
 */
const PlacePin = ({ place, selected = false, onPress }: PlacePinProps) => {
  const category = placeCategories[place.category];

  const subtitle = place.priceRange
    ? formatPrice(place.priceRange)
    : category.label;

  return (
    <Container
      accessibilityRole="button"
      accessibilityLabel={`${place.name}, ${category.label}`}
      onPress={() => onPress?.(place)}
    >
      <Row>
        <IconCircle $color={category.color}>
          <Icon name={category.icon} size={16} color="white" />
        </IconCircle>
        <Bubble $selected={selected}>
          {place.rating !== null ? (
            <TitleRow>
              <Icon
                name="star"
                size={9}
                color={selected ? "background" : "textPrimary"}
              />
              <Title $selected={selected}>{place.rating.toFixed(1)}</Title>
            </TitleRow>
          ) : (
            <Title $selected={selected} numberOfLines={1}>
              {place.name}
            </Title>
          )}
          <Subtitle numberOfLines={1}>{subtitle}</Subtitle>
        </Bubble>
      </Row>
      <Tail $selected={selected} />
    </Container>
  );
};

export default memo(PlacePin);
