import BaseInput from "@/components/BaseInput";
import BaseRegisterButton from "@/components/BaseRegisterButton";
import React, { useState } from "react";
import { View } from "react-native";
import {
  Container,
  OptionButton,
  OptionButtonText,
  Title,
} from "./styles";

const RegisterEmail = () => {
  const [email, setEmail] = useState("");

  const handleOptionPress = (option: string) => {
    const emailPrefix = email.split("@")[0] || "";
    setEmail(emailPrefix + option);
  };

  const handleContinue = () => {
    // router.push("/proximaTela");
  };

  return (
    <Container>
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

      <BaseRegisterButton
        onPress={handleContinue}
      />
    </Container>
  );
};

export default RegisterEmail;