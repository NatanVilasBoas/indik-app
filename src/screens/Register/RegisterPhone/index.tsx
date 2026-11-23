import BaseInput from "@/components/BaseInput";
import CTAButton from "@/components/CTAButton";
import Icon from "@/components/Icon";
import { RegisterScreensBaseProps } from "@/shared/interfaces/registerScreens";
import { formatPhone, onlyDigits } from "@/shared/utils/formatters";
import { RegisterActions } from "@/store/slices/register";
import React, { useState } from "react";
import { View } from "react-native";
import { useDispatch } from "react-redux";
import { Container, Title } from "./styles";

const PHONE_LENGTH = 11;

const RegisterPhone = ({ handleContinue }: RegisterScreensBaseProps) => {
  const dispatch = useDispatch();
  const [phone, setPhone] = useState("");

  const buttonDisabled = onlyDigits(phone).length !== PHONE_LENGTH;

  const handleContinuePress = () => {
    dispatch(
      RegisterActions.setRegisterData({
        cellphone: onlyDigits(phone),
      }),
    );
    handleContinue();
  };

  return (
    <Container>
      <Title>Qual é o seu celular?</Title>
      <View style={{ marginTop: 32 }}>
        <BaseInput
          placeholder="(00) 00000-0000"
          value={phone}
          onChangeText={(value) => setPhone(formatPhone(value))}
          keyboardType="phone-pad"
          autoComplete="tel"
          textContentType="telephoneNumber"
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

export default RegisterPhone;
