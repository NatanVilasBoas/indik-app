import React from "react";
import Icon from "../Icon";
import { Container, Label, RadioCircle, SelectedCircle } from "./styles";

interface BaseRadioButtonProps {
  label?: string | React.ReactNode;
  selected?: boolean;
  onToggle?: (value: boolean) => void;
  disabled?: boolean;
}

const BaseRadioButton = ({
  label,
  selected,
  onToggle,
  disabled,
}: BaseRadioButtonProps) => {
  return (
    <Container
      disabled={disabled}
      onPress={() => onToggle && onToggle(!selected)}
    >
      <RadioCircle selected={!!selected} disabled={disabled}>
        {selected && (
          <SelectedCircle disabled={disabled}>
            <Icon
              name="checkRounded"
              color={disabled ? "greyLight" : "white"}
              size={10}
            />
          </SelectedCircle>
        )}
      </RadioCircle>
      {typeof label === "string" ? (
        <Label disabled={disabled} selected={!!selected}>
          {label}
        </Label>
      ) : (
        label
      )}
    </Container>
  );
};

export default BaseRadioButton;
