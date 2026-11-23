import theme from "@/shared/theme/theme";
import React from "react";
import { Image, Text, View } from "react-native";

const Loading = () => {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "white",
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
        }}
      >
        Estamos configurando {"\n"}tudo{" "}
        <Text
          style={{
            fontSize: 24,
            textAlign: "center",
            fontFamily: theme.fonts.PlusJakartaSansBold,
          }}
        >
          para você...
        </Text>
      </Text>
    </View>
  );
};

export default Loading;
