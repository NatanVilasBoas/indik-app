import BaseInput from "@/components/BaseInput";
import CTAButton from "@/components/CTAButton";
import Icon from "@/components/Icon";
import { RegisterScreensBaseProps } from "@/shared/interfaces/registerScreens";
import React, { useState } from "react";
import { Text, View } from "react-native";
import * as yup from "yup";
import { Container, Title } from "./styles";

const birthDateSchema = yup.object({
  birthDate: yup
    .date()
    .transform((value, originalValue) => {
      if (!originalValue || typeof originalValue !== "string") {
        return value;
      }

      const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(originalValue);

      if (!match) {
        return new Date("");
      }

      const [, dayString, monthString, yearString] = match;
      const day = Number(dayString);
      const month = Number(monthString);
      const year = Number(yearString);

      const date = new Date(year, month - 1, day);

      if (
        date.getFullYear() !== year ||
        date.getMonth() !== month - 1 ||
        date.getDate() !== day
      ) {
        return new Date("");
      }

      return date;
    })
    .typeError("Data inválida")
    .min(
      new Date(
        new Date().getFullYear() - 100,
        new Date().getMonth(),
        new Date().getDate(),
      ),
      "A data não pode ser superior a 100 anos",
    )
    .max(new Date(), "A data não pode ser futura")
    .required("Informe sua data de nascimento"),
});

const RegisterBirthDate = ({ handleContinue }: RegisterScreensBaseProps) => {
  const [birthDate, setBirthDate] = useState("");
  const [error, setError] = useState<string | undefined>();

  const validateBirthDate = async (value: string) => {
    try {
      await birthDateSchema.validate({ birthDate: value });
      setError(undefined);
      return true;
    } catch (validationError) {
      if (validationError instanceof yup.ValidationError) {
        setError(validationError.message);
      }
      return false;
    }
  };

  const handleBirthDateChange = (value: string) => {
    const numbersOnly = value.replace(/\D/g, "").slice(0, 8);

    let maskedValue = numbersOnly;

    if (numbersOnly.length > 4) {
      maskedValue = `${numbersOnly.slice(0, 2)}/${numbersOnly.slice(2, 4)}/${numbersOnly.slice(4)}`;
    } else if (numbersOnly.length > 2) {
      maskedValue = `${numbersOnly.slice(0, 2)}/${numbersOnly.slice(2)}`;
    }

    setBirthDate(maskedValue);
    setError(undefined);
  };

  const buttonDisabled = birthDate.length !== 10 || !!error;

  const handleSubmit = async () => {
    const isValid = await validateBirthDate(birthDate);

    if (!isValid) return;

    handleContinue();
  };

  return (
    <Container>
      <Title>Informe sua data de nascimento</Title>

      <View style={{ marginTop: 32 }}>
        <BaseInput
          placeholder="00/00/0000"
          value={birthDate}
          onChangeText={handleBirthDateChange}
          keyboardType="number-pad"
        />
        <Text style={{ color: "red", marginTop: 4 }}>{error}</Text>
      </View>

      <CTAButton disabled={buttonDisabled} onPress={handleSubmit}>
        <Icon
          name="arrowRight"
          color={buttonDisabled ? "white" : "primaryDark"}
        />
      </CTAButton>
    </Container>
  );
};

export default RegisterBirthDate;
