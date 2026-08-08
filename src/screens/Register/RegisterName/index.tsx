import BaseInput from "@/components/BaseInput";
import CTAButton from "@/components/CTAButton";
import Icon from "@/components/Icon";
import RegisterScreen from "@/components/RegisterScreen";
import React, { useState } from "react";
import { View } from "react-native";
import { Container, Title } from "./styles";

const RegisterName = () => {
  const [name, setName] = useState("");

  return (
    <RegisterScreen currentStep={2} totalSteps={2}>
      <Container>
        <Title>Como devemos te chamar?</Title>
        <View style={{ marginTop: 32 }}>
          <BaseInput
            placeholder="Digite seu nome aqui"
            value={name}
            onChangeText={setName}
          />
        </View>
        <CTAButton>
          <Icon name="arrowRight" color="white" />
        </CTAButton>
      </Container>
    </RegisterScreen>
  );
};

export default RegisterName;
