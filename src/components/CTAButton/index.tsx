import React from "react";
import { Text, TouchableOpacityProps } from "react-native";
import { Container, Content } from "./styles";

interface CTAButtonProps extends TouchableOpacityProps {
  children?: React.ReactNode | string;
}

const CTAButton = ({ children, ...props }: CTAButtonProps) => {
  return (
    <Container>
      <Content {...props}>
        {typeof children === "string" ? (
          <Text style={{ color: props.disabled ? "white" : "black" }}>
            {children}
          </Text>
        ) : (
          children
        )}
      </Content>
    </Container>
  );
};

export default CTAButton;
