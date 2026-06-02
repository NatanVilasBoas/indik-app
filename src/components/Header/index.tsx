import Icon from "@/components/Icon";
import { useRouter } from "expo-router";
import React from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Container } from "./styles";

const Header = () => {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <Container style={{ paddingTop: insets.top }}>
      {router.canGoBack() ? (
        <Icon name="arrowLeft" color="black" onPress={() => router.back()} />
      ) : null}
    </Container>
  );
};

export default Header;
