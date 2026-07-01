import React, { useEffect, useState } from "react";
import { Keyboard, Platform, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Container, Content } from "./styles";

interface CTAButtonProps {
  children?: React.ReactNode | string;
}

const CTAButton = ({ children }: CTAButtonProps) => {
  const insets = useSafeAreaInsets();
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  useEffect(() => {
    const showEvent =
      Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow";
    const hideEvent =
      Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide";

    const showSubscription = Keyboard.addListener(showEvent, (event) => {
      setKeyboardHeight(event.endCoordinates.height);
    });

    const hideSubscription = Keyboard.addListener(hideEvent, () => {
      setKeyboardHeight(0);
    });

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  const bottomOffset =
    keyboardHeight > 0 ? keyboardHeight + 8 : Math.max(insets.bottom, 16);

  return (
    <Container $bottomOffset={bottomOffset}>
      <Content>
        {typeof children === "string" ? (
          <Text style={{ color: "white" }}>{children}</Text>
        ) : (
          children
        )}
      </Content>
    </Container>
  );
};

export default CTAButton;
