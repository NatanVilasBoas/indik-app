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

  const buttonDisabled = name.trim().length < 3;

  const handleContinuePress = () => {
    dispatch(
      RegisterActions.setRegisterData({
        name,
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
        />
      </View>
      <CTAButton disabled={buttonDisabled} onPress={handleContinuePress}>
        <Icon
          name="arrowRight"
          color={buttonDisabled ? "white" : "primaryDark"}
        />
      </CTAButton>
    </Container>
  );
};

export default RegisterName;
