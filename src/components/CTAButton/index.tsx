import React, { useEffect, useState } from "react";
import { Keyboard, Platform, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Container } from "./styles";

const CTAButton = () => {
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
      <Text style={{ color: "white" }}>CTAButton</Text>
    </Container>
  );
};

export default CTAButton;
