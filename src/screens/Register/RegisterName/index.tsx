import BaseInput from "@/components/BaseInput";
import CTAButton from "@/components/CTAButton";
import Icon from "@/components/Icon";
import React, { useState } from "react";
import { View } from "react-native";
import { Container, Title } from "./styles";
import { RegisterScreensBaseProps } from "@/shared/interfaces/registerScreens";

const RegisterName = ({ handleContinue }: RegisterScreensBaseProps) => {
  const [name, setName] = useState("");

  const buttonDisabled = name.trim().length < 3;

  return (
    <Container>
      <Title>Como devemos te chamar?</Title>
      <View style={{ marginTop: 32 }}>
        <BaseInput
          placeholder="Digite seu nome aqui"
          value={name}
          onChangeText={setName}
        />
      </View>
      <CTAButton disabled={buttonDisabled} onPress={handleContinue}>
        <Icon
          name="arrowRight"
          color={buttonDisabled ? "white" : "primaryDark"}
        />
      </CTAButton>
    </Container>
  );
};

export default RegisterName;
