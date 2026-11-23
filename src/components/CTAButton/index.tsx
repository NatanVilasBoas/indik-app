import React from "react";
import { Text, TouchableOpacityProps } from "react-native";
import { Container, Content } from "./styles";

interface CTAButtonProps extends TouchableOpacityProps {
  children?: React.ReactNode | string;
  isAbsolute?: boolean;
}

const CTAButton = ({
  children,
  isAbsolute = true,
  ...props
}: CTAButtonProps) => {
  const renderContent = () => (
    <Content {...props}>
      {typeof children === "string" ? (
        <Text style={{ color: props.disabled ? "white" : "black" }}>
          {children}
        </Text>
      ) : (
        children
      )}
    </Content>
  );

  if (isAbsolute) {
    return <Container>{renderContent()}</Container>;
  }

  return renderContent();
};

export default CTAButton;
