import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { View } from "react-native";
import Icon from "../Icon";

const TextLogo = () => {
  return (
    <View
      style={{
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        width: 77,
        height: 30,
      }}
    >
      <Icon name="logoText" color="white" size={77} />
      <LinearGradient
        colors={["#FD124D", "#FFCF0FFA"]}
        end={{ x: 1, y: 0 }}
        style={{
          marginTop: 4,
          width: "100%",
          height: "8%",
        }}
      ></LinearGradient>
    </View>
  );
};

export default TextLogo;
