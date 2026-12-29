import BaseInput from "@/components/BaseInput";
import CTAButton from "@/components/CTAButton";
import Icon from "@/components/Icon";
import { RegisterScreensBaseProps } from "@/shared/interfaces/registerScreens";
import { birthDateSchema } from "@/shared/schemas/birthDate";
import { formatBirthDate } from "@/shared/utils/formatters";
import { RegisterActions } from "@/store/slices/register";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import { Text, View } from "react-native";
import { useDispatch } from "react-redux";
import * as yup from "yup";
import { Container, Title } from "./styles";

interface BirthDateFormValues {
  birthDate: string;
}

const birthDateResolver = async (values: BirthDateFormValues) => {
  try {
    const validatedValues = await birthDateSchema.validate(values, {
      abortEarly: false,
    });

    return {
      values: validatedValues,
      errors: {},
    };
  } catch (error) {
    if (!(error instanceof yup.ValidationError)) {
      return { values: {}, errors: {} };
    }

    return {
      values: {},
      errors: error.inner.reduce(
        (acc, currentError) => {
          if (currentError.path) {
            acc[currentError.path] = {
              type: currentError.type ?? "validation",
              message: currentError.message,
            };
          }

          return acc;
        },
        {} as Record<string, { type: string; message: string }>,
      ),
    };
  }
};

const RegisterBirthDate = ({ handleContinue }: RegisterScreensBaseProps) => {
  const dispatch = useDispatch();
  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<BirthDateFormValues>({
    defaultValues: { birthDate: "" },
    mode: "onBlur",
    resolver: birthDateResolver,
  });

  const birthDateValue = watch("birthDate") || "";
  const errorMessage = errors.birthDate?.message;
  const buttonDisabled = birthDateValue.length !== 10 || !!errorMessage;

  const onSubmit = () => {
    dispatch(
      RegisterActions.setRegisterData({
        birthDate: birthDateValue,
      }),
    );
    handleContinue();
  };

  return (
    <Container>
      <Title>Informe sua data de nascimento</Title>

      <View style={{ marginTop: 32 }}>
        <Controller
          control={control}
          name="birthDate"
          render={({ field }) => (
            <BaseInput
              placeholder="00/00/0000"
              value={field.value}
              onChangeText={(value) => field.onChange(formatBirthDate(value))}
              onBlur={field.onBlur}
              keyboardType="number-pad"
            />
          )}
        />
        <Text style={{ color: "red", marginTop: 4 }}>{errorMessage}</Text>
      </View>

      <CTAButton disabled={buttonDisabled} onPress={() => handleSubmit(onSubmit)()}>
        <Icon
          name="arrowRight"
          color={buttonDisabled ? "onDisabled" : "onPrimary"}
        />
      </CTAButton>
    </Container>
  );
};

export default RegisterBirthDate;
