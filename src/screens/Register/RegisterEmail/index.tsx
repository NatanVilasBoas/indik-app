import BaseInput from "@/components/BaseInput";
import CTAButton from "@/components/CTAButton";
import Icon from "@/components/Icon";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { View } from "react-native";
import { Container, OptionButton, OptionButtonText, Title } from "./styles";

const RegisterEmail = () => {
  const [email, setEmail] = useState("");
  const router = useRouter();

  const handleOptionPress = (option: string) => {
    const emailPrefix = email.split("@")[0] || "";
    setEmail(emailPrefix + option);
  };

  const handleContinue = () => {
    router.push("/registerName");
  };

  return (
    <Container behavior="padding">
      <Title>Informe seu e-mail</Title>
      <View style={{ marginTop: 32 }}>
        <BaseInput
          placeholder="seuemail@gmail.com"
          value={email}
          onChangeText={setEmail}
        />
        <View style={{ flexDirection: "row", gap: 8, marginTop: 8 }}>
          <OptionButton onPress={() => handleOptionPress("@gmail.com")}>
            <OptionButtonText>@gmail.com</OptionButtonText>
          </OptionButton>
          <OptionButton onPress={() => handleOptionPress("@outlook.com")}>
            <OptionButtonText>@outlook.com</OptionButtonText>
          </OptionButton>
        </View>
      </View>
      <CTAButton onPress={handleContinue}>
        <Icon name="arrowRight" color="white" />
      </CTAButton>
    </Container>
  );
};

export default RegisterEmail;
