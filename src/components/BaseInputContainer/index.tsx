import React from "react";
import { View, ViewStyle } from "react-native";
import {
  Container,
  Content,
  LabelText,
  LeftIconContainer,
  RedLabelText,
  RightIconContainer,
  SupportText,
} from "./styles";

interface BaseInputProps {
  children?: React.ReactNode;
  label?: string;
  required?: boolean;
  supportText?: string;
  disabled?: boolean;
  focused?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerStyle?: ViewStyle;
}

export default function BaseInputContainer({
  children,
  label,
  required,
  supportText,
  disabled = false,
  focused = false,
  leftIcon,
  rightIcon,
  containerStyle,
}: BaseInputProps) {
  return (
    <View>
      {label && (
        <LabelText>
          {label}
          {required && <RedLabelText> *</RedLabelText>}
        </LabelText>
      )}
      <Container disabled={disabled} focused={focused} style={containerStyle}>
        {leftIcon && <LeftIconContainer>{leftIcon}</LeftIconContainer>}
        <Content>{children}</Content>
        {rightIcon && <RightIconContainer>{rightIcon}</RightIconContainer>}
      </Container>
      {supportText && <SupportText>{supportText}</SupportText>}
    </View>
  );
}
