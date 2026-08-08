import Header from "@/components/Header";
import React from "react";
import { Platform } from "react-native";
import { Card, Screen } from "./styles";

interface RegisterScreenProps {
  children: React.ReactNode;
  currentStep: number;
  totalSteps: number;
}

const RegisterScreen = ({
  children,
  currentStep,
  totalSteps,
}: RegisterScreenProps) => {
  return (
    <Screen behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <Header currentStep={currentStep} totalSteps={totalSteps} />
      <Card>{children}</Card>
    </Screen>
  );
};

export default RegisterScreen;
