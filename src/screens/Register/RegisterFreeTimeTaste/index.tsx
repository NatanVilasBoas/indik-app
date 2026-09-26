import BaseChip from "@/components/BaseChip";
import CTAButton from "@/components/CTAButton";
import Icon from "@/components/Icon";
import { RegisterScreensBaseProps } from "@/shared/interfaces/registerScreens";
import freeTimeOptions from "@/shared/mocks/freetime-taste-options.json";
import React from "react";
import { Container, OptionsContainer, Title, TitleBold } from "./styles";

const RegisterFreeTimeTaste = ({
  handleContinue,
}: RegisterScreensBaseProps) => {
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
        O que gosta de fazer no <TitleBold>tempo livre?</TitleBold>
      </Title>
      <OptionsContainer>
        {freeTimeOptions.options.map((option) => (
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

export default RegisterFreeTimeTaste;
