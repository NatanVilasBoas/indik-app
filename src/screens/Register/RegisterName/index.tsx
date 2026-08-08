import BaseInput from "@/components/BaseInput";
import CTAButton from "@/components/CTAButton";
import Icon from "@/components/Icon";
import RegisterScreen from "@/components/RegisterScreen";
import React, { useState } from "react";
import { View } from "react-native";
import { Container, Title } from "./styles";

const RegisterName = () => {
  const [name, setName] = useState("");

  const buttonDisabled = name.trim().length < 3;

  return (
    <RegisterScreen currentStep={3} totalSteps={10}>
      <Container>
        <Title>Como devemos te chamar?</Title>
        <View style={{ marginTop: 32 }}>
          <BaseInput
            placeholder="Digite seu nome aqui"
            value={name}
            onChangeText={setName}
          />
        </View>
        <CTAButton disabled={buttonDisabled}>
          <Icon
            name="arrowRight"
            color={buttonDisabled ? "white" : "primaryDark"}
          />
        </CTAButton>
      </Container>
    </RegisterScreen>
  );
};

export default RegisterName;
