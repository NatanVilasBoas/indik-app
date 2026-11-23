import BaseInput from "@/components/BaseInput";
import CTAButton from "@/components/CTAButton";
import Icon from "@/components/Icon";
import { RegisterScreensBaseProps } from "@/shared/interfaces/registerScreens";
import { RegisterActions } from "@/store/slices/register";
import React, { useState } from "react";
import { View } from "react-native";
import { useDispatch } from "react-redux";
import { Container, OptionButton, OptionButtonText, Title } from "./styles";

const RegisterEmail = ({ handleContinue }: RegisterScreensBaseProps) => {
  const dispatch = useDispatch();
  const [email, setEmail] = useState("");

  const buttonDisabled = !email.includes("@") || !email.includes(".");

  const handleOptionPress = (option: string) => {
    const emailPrefix = email.split("@")[0] || "";
    setEmail(emailPrefix + option);
  };

  const handleContinuePress = () => {
    dispatch(RegisterActions.setRegisterData({ email }));
    handleContinue();
  };

  return (
    <Container>
      <Title>Informe seu e-mail</Title>
      <View style={{ marginTop: 16 }}>
        <BaseInput
          placeholder="seuemail@gmail.com"
          value={email}
          onChangeText={setEmail}
        />
        <View style={{ flexDirection: "row", gap: 8, marginTop: 8 }}>
          <OptionButton onPress={() => handleOptionPress("@gmail.com")}>
            <OptionButtonText>@gmail.com</OptionButtonText>
          </OptionButton>
          <OptionButton onPress={() => handleOptionPress("@hotmail.com")}>
            <OptionButtonText>@hotmail.com</OptionButtonText>
          </OptionButton>
          <OptionButton onPress={() => handleOptionPress("@outlook.com")}>
            <OptionButtonText>@outlook.com</OptionButtonText>
          </OptionButton>
        </View>
      </View>
      <CTAButton onPress={handleContinuePress} disabled={buttonDisabled}>
        <Icon
          name="arrowRight"
          color={buttonDisabled ? "onDisabled" : "onPrimary"}
        />
      </CTAButton>
    </Container>
  );
};

export default RegisterEmail;
