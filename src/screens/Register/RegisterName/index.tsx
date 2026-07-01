import BaseInput from "@/components/BaseInput";
import CTAButton from "@/components/CTAButton";
import Icon from "@/components/Icon";
import React, { useState } from "react";
import { View } from "react-native";
import { Container, Title } from "./styles";

const RegisterName = () => {
  const [name, setName] = useState("");

  return (
    <Container behavior="padding">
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
  );
};

export default RegisterName;
