import BaseInput from "@/components/BaseInput";
import CTAButton from "@/components/CTAButton";
import Icon from "@/components/Icon";
import { RegisterScreensBaseProps } from "@/shared/interfaces/registerScreens";
import { RegisterActions } from "@/store/slices/register";
import React, { useState } from "react";
import { View } from "react-native";
import { useDispatch } from "react-redux";
import { Container, Title } from "./styles";

const RegisterName = ({ handleContinue }: RegisterScreensBaseProps) => {
  const dispatch = useDispatch();
  const [name, setName] = useState("");

  // Sobrenome é opcional: com um único nome, lastName vai como "" para a API
  // (ver splitFullName em shared/utils/formatters).
  const nameParts = name.trim().split(/\s+/).filter(Boolean);
  const buttonDisabled = nameParts.length === 0 || nameParts[0].length < 2;

  const handleContinuePress = () => {
    dispatch(
      RegisterActions.setRegisterData({
        name: nameParts.join(" "),
      }),
    );
    handleContinue();
  };

  return (
    <Container>
      <Title>Como devemos te chamar?</Title>
      <View style={{ marginTop: 32 }}>
        <BaseInput
          placeholder="Digite seu nome aqui"
          value={name}
          onChangeText={setName}
          autoCapitalize="words"
          autoComplete="name"
          textContentType="name"
        />
      </View>
      <CTAButton disabled={buttonDisabled} onPress={handleContinuePress}>
        <Icon
          name="arrowRight"
          color={buttonDisabled ? "onDisabled" : "onPrimary"}
        />
      </CTAButton>
    </Container>
  );
};

export default RegisterName;
