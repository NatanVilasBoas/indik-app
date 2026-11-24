import Icon from "@/components/Icon";
import { Category } from "@/shared/interfaces/category";
import React from "react";
import { Background, Container, Label } from "./styles";

interface CategoryCardProps {
  category: Category;
  onPress?: (category: Category) => void;
}

const CategoryCard = ({ category, onPress }: CategoryCardProps) => {
  return (
    <Container
      onPress={() => onPress?.(category)}
      accessibilityRole="button"
      accessibilityLabel={category.label}
    >
      <Background source={category.image} contentFit="cover" />
      <Icon name={category.icon} color="white" size={category.iconSize ?? 32} />
      <Label numberOfLines={1}>{category.label}</Label>
    </Container>
  );
};

export default CategoryCard;
