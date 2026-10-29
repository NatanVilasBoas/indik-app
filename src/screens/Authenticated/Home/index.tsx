import theme from "@/shared/theme/theme";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BottomBackground, Container, TopContent } from "./styles";

const Home = () => {
  return (
    <SafeAreaView
      edges={["top", "left", "right"]}
      style={{ flex: 1, backgroundColor: theme.colors.primaryBlue }}
    >
      <Container>
        <LinearGradient
          colors={[
            theme.colors.primaryBlue,
            "#4663D6",
            theme.colors.primaryBlueLight,
            "#599CE1",
          ]}
          locations={[0.2, 0.3, 0.9, 1]}
          style={{
            position: "absolute",
            top: 0,
            width: "100%",
            height: "67%",
          }}
        >
          <TopContent>
            <Text>Welcome to the Home Screen</Text>
          </TopContent>
        </LinearGradient>
        <BottomBackground></BottomBackground>
      </Container>
    </SafeAreaView>
  );
};

export default Home;
