import React from "react";
import Icon from "../Icon";
import { Container, Label } from "./styles";

interface BaseChipProps {
  label: string;
  onPress?: () => void;
  selected?: boolean;
}

const BaseChip = ({ label, onPress, selected }: BaseChipProps) => {
  return (
    <Container onPress={onPress} selected={selected}>
      <Label selected={selected}>{label}</Label>
      <Icon
        name={selected ? "check" : "plus"}
        color={selected ? "chipSelectedText" : "chipText"}
        size={10}
      />
    </Container>
  );
};

export default BaseChip;
