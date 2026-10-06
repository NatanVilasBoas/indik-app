import BasePasswordInput from "@/components/BasePasswordInput";
import CTAButton from "@/components/CTAButton";
import Icon from "@/components/Icon";
import { RegisterScreensBaseProps } from "@/shared/interfaces/registerScreens";
import { RegisterActions } from "@/store/slices/register";
import React, { useMemo, useState } from "react";
import { useDispatch } from "react-redux";
import {
  Container,
  InputContainer,
  RequiredContainer,
  RequiredText,
  RequiredTextBold,
  StrengthBar,
  StrengthLabel,
  StrengthSegment,
  Title,
  TitleBold,
} from "./styles";

const RegisterPassword = ({ handleContinue }: RegisterScreensBaseProps) => {
  const dispatch = useDispatch();
  const [name, setName] = useState("");

  const handleContinuePress = () => {
    dispatch(
      RegisterActions.setRegisterData({
        password: name,
      }),
    );
    handleContinue();
  };

  const hasMinLength = name.length >= 8;
  const hasSpecialCharacter = /[!@#$%]/.test(name);
  const hasTwoNumbers = (name.match(/\d/g) ?? []).length >= 2;

  const strengthScore = [
    hasMinLength,
    hasSpecialCharacter,
    hasTwoNumbers,
  ].filter(Boolean).length;

  const strength = useMemo<"weak" | "medium" | "strong">(() => {
    if (strengthScore <= 1) return "weak";
    if (strengthScore === 2) return "medium";
    return "strong";
  }, [strengthScore]);

  const buttonDisabled = strengthScore < 1;

  return (
    <Container>
      <Title>
        Agora crie <TitleBold>sua senha</TitleBold>
      </Title>
      <InputContainer>
        <BasePasswordInput value={name} onChangeText={setName} />
        <StrengthBar>
          <StrengthSegment $active={strengthScore >= 1} $strength={strength} />
          <StrengthSegment $active={strengthScore >= 2} $strength={strength} />
          <StrengthSegment $active={strengthScore >= 3} $strength={strength} />
          {strengthScore > 0 && (
            <StrengthLabel $strength={strength}>
              {strength === "weak"
                ? "Fraca"
                : strength === "medium"
                  ? "Média"
                  : "Forte"}
            </StrengthLabel>
          )}
        </StrengthBar>
      </InputContainer>
      <RequiredContainer>
        <RequiredText>
          Sua senha deve conter as seguintes características:
        </RequiredText>
        <RequiredText>
          <RequiredTextBold>8</RequiredTextBold> caracteres
        </RequiredText>
        <RequiredText>
          <RequiredTextBold>1</RequiredTextBold> caráter especial(!@#$%)
        </RequiredText>
        <RequiredText>
          <RequiredTextBold>2</RequiredTextBold> números
        </RequiredText>
      </RequiredContainer>
      <CTAButton disabled={buttonDisabled} onPress={handleContinuePress}>
        <Icon
          name="arrowRight"
          color={buttonDisabled ? "white" : "primaryDark"}
        />
      </CTAButton>
    </Container>
  );
};

export default RegisterPassword;
