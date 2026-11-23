import BasePasswordInput from "@/components/BasePasswordInput";
import CTAButton from "@/components/CTAButton";
import Icon from "@/components/Icon";
import { useCreateUserMutation } from "@/services/endpoints/user";
import { getApiErrorMessage } from "@/services/utils/getApiErrorMessage";
import { RegisterScreensBaseProps } from "@/shared/interfaces/registerScreens";
import { buildCreateUserPayload } from "@/shared/utils/register";
import { useAppSelector } from "@/store/hooks";
import React, { useMemo, useState } from "react";
import { ActivityIndicator } from "react-native";
import Toast from "react-native-toast-message";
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
  const registerData = useAppSelector((state) => state.register.registerData);
  const [createUser, { isLoading }] = useCreateUserMutation();
  const [password, setPassword] = useState("");

  const handleContinuePress = async () => {
    try {
      await createUser(buildCreateUserPayload(registerData, password)).unwrap();

      Toast.show({
        type: "success",
        text1: "Conta criada com sucesso!",
        text2: "Faça login para continuar.",
      });
      handleContinue();
    } catch (error) {
      Toast.show({
        type: "error",
        text1: "Não foi possível criar sua conta",
        text2: getApiErrorMessage(error),
      });
    }
  };

  // A API (IsStrongPassword) exige ao menos 8 caracteres, 1 letra maiúscula,
  // 1 minúscula, 1 número e 1 símbolo. Pedimos 2 números por regra do app.
  const hasMinLength = password.length >= 8;
  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const hasSpecialCharacter = /[^A-Za-z0-9]/.test(password);
  const hasTwoNumbers = (password.match(/\d/g) ?? []).length >= 2;

  const requirements = [
    hasMinLength,
    hasUppercase,
    hasLowercase,
    hasSpecialCharacter,
    hasTwoNumbers,
  ];
  const strengthScore = requirements.filter(Boolean).length;
  const allRequirementsMet = strengthScore === requirements.length;

  const strength = useMemo<"weak" | "medium" | "strong">(() => {
    if (strengthScore <= 2) return "weak";
    if (strengthScore < requirements.length) return "medium";
    return "strong";
  }, [strengthScore, requirements.length]);

  // Todos os requisitos listados abaixo precisam ser atendidos.
  const buttonDisabled = !allRequirementsMet || isLoading;

  return (
    <Container>
      <Title>
        Agora crie <TitleBold>sua senha</TitleBold>
      </Title>
      <InputContainer>
        <BasePasswordInput
          value={password}
          onChangeText={setPassword}
          autoComplete="new-password"
          textContentType="newPassword"
        />
        <StrengthBar>
          <StrengthSegment $active={strengthScore >= 1} $strength={strength} />
          <StrengthSegment $active={strengthScore >= 3} $strength={strength} />
          <StrengthSegment $active={allRequirementsMet} $strength={strength} />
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
          <RequiredTextBold>1</RequiredTextBold> letra maiúscula
        </RequiredText>
        <RequiredText>
          <RequiredTextBold>1</RequiredTextBold> letra minúscula
        </RequiredText>
        <RequiredText>
          <RequiredTextBold>1</RequiredTextBold> caractere especial (ex: !@#$%)
        </RequiredText>
        <RequiredText>
          <RequiredTextBold>2</RequiredTextBold> números
        </RequiredText>
      </RequiredContainer>
      <CTAButton disabled={buttonDisabled} onPress={handleContinuePress}>
        {isLoading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Icon
            name="arrowRight"
            color={buttonDisabled ? "onDisabled" : "onPrimary"}
          />
        )}
      </CTAButton>
    </Container>
  );
};

export default RegisterPassword;
