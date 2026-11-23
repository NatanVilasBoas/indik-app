import React from "react";
import { Image, Text, View } from "react-native";
import { useTheme } from "styled-components/native";

const Loading = () => {
  const theme = useTheme();

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: theme.colors.background,
      }}
    >
      <Image
        source={require("../../../assets/images/loading.gif")}
        style={{ width: 120, height: 120 }}
      />
      <Text
        style={{
          marginTop: 8,
          fontSize: 24,
          textAlign: "center",
          fontFamily: theme.fonts.PlusJakartaSansRegular,
          color: theme.colors.textPrimary,
        }}
      >
        Estamos configurando {"\n"}tudo{" "}
        <Text
          style={{
            fontSize: 24,
            textAlign: "center",
            fontFamily: theme.fonts.PlusJakartaSansBold,
            color: theme.colors.textPrimary,
          }}
        >
          para você...
        </Text>
      </Text>
    </View>
  );
};

export default Loading;
