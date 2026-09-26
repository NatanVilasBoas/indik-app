import BaseChip from "@/components/BaseChip";
import CTAButton from "@/components/CTAButton";
import Icon from "@/components/Icon";
import { RegisterScreensBaseProps } from "@/shared/interfaces/registerScreens";
import drinkOptions from "@/shared/mocks/drink-taste-options.json";
import React from "react";
import { Container, OptionsContainer, Title, TitleBold } from "./styles";

const RegisterDrinkTaste = ({ handleContinue }: RegisterScreensBaseProps) => {
  const [selectedItens, setSelectedItens] = React.useState<string[]>([]);

  const handleSelectItem = (item: string) => {
    if (selectedItens.includes(item)) {
      setSelectedItens(selectedItens.filter((i) => i !== item));
    } else {
      setSelectedItens([...selectedItens, item]);
    }
  };

  const buttonDisabled = selectedItens.length === 0;

  return (
    <Container>
      <Title>
        Fale mais sobre suas <TitleBold>bebidas favoritas</TitleBold>
      </Title>
      <OptionsContainer>
        {drinkOptions.options.map((option) => (
          <BaseChip
            key={option.id}
            label={option.name}
            selected={selectedItens.includes(option.value)}
            onPress={() => handleSelectItem(option.value)}
          />
        ))}
      </OptionsContainer>
      <CTAButton onPress={handleContinue} disabled={buttonDisabled}>
        <Icon
          name="arrowRight"
          color={buttonDisabled ? "white" : "primaryDark"}
        />
      </CTAButton>
    </Container>
  );
};

export default RegisterDrinkTaste;
