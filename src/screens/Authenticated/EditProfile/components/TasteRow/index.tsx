import BaseChip from "@/components/BaseChip";
import Icon from "@/components/Icon";
import React from "react";
import type { Taste } from "../../tastes";
import {
  Chevron,
  Container,
  Description,
  Header,
  Options,
  Texts,
  Title,
} from "./styles";

interface TasteRowProps {
  taste: Taste;
  selected: string[];
  expanded: boolean;
  onToggleExpanded: () => void;
  onToggleOption: (value: string) => void;
}

/** Linha de um gosto. Fechada mostra o resumo; aberta mostra as opções. */
const TasteRow = ({
  taste,
  selected,
  expanded,
  onToggleExpanded,
  onToggleOption,
}: TasteRowProps) => {
  const summary = taste.options
    .filter(({ value }) => selected.includes(value))
    .map(({ name }) => name)
    .join(", ");

  return (
    <Container>
      <Header
        accessibilityRole="button"
        accessibilityState={{ expanded }}
        onPress={onToggleExpanded}
      >
        <Icon name={taste.icon} size={24} color={taste.iconColor} />
        <Texts>
          <Title>
            {taste.label} ({selected.length})
          </Title>
          {!expanded && (
            <Description numberOfLines={2}>
              {summary || "Toque para escolher"}
            </Description>
          )}
        </Texts>
        <Chevron $expanded={expanded}>
          <Icon name="chevronRight" size={12} color="textSubtle" />
        </Chevron>
      </Header>
      {expanded && (
        <Options>
          {taste.options.map(({ id, name, value }) => (
            <BaseChip
              key={id}
              label={name}
              selected={selected.includes(value)}
              onPress={() => onToggleOption(value)}
            />
          ))}
        </Options>
      )}
    </Container>
  );
};

export default TasteRow;
