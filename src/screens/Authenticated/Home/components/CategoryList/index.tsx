import { Category } from "@/shared/interfaces/category";
import React from "react";
import CategoryCard from "../CategoryCard";
import { List } from "./styles";

interface CategoryListProps {
  data: Category[];
  onPressCategory?: (category: Category) => void;
}

const CategoryList = ({ data, onPressCategory }: CategoryListProps) => {
  return (
    <List
      horizontal
      showsHorizontalScrollIndicator={false}
      data={data}
      keyExtractor={(item) => (item as Category).id}
      renderItem={({ item }) => (
        <CategoryCard category={item as Category} onPress={onPressCategory} />
      )}
      contentContainerStyle={{ gap: 12, paddingHorizontal: 16 }}
    />
  );
};

export default CategoryList;
