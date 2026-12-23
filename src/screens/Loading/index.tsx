import type { ThemeMode } from "@/shared/theme/themes";
import React from "react";
import { Image, Text, View } from "react-native";
import { useTheme } from "styled-components/native";

/** O GIF tem fundo transparente: desenho escuro no claro e claro no escuro. */
const loadingGif: Record<ThemeMode, number> = {
  light: require("../../../assets/images/loading.gif"),
  dark: require("../../../assets/images/loading-dark.gif"),
};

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
        source={loadingGif[theme.mode]}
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
