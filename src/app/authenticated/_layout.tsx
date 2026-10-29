import Icon from "@/components/Icon";
import theme from "@/shared/theme/theme";
import { Tabs } from "expo-router";
import React from "react";
import { View } from "react-native";

const AuthenticatedLayout = () => {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveBackgroundColor: "transparent",
        tabBarItemStyle: {
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 16,
          borderWidth: 1,
        },
        tabBarActiveTintColor: "black",
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Início",
          tabBarIcon: ({ focused }) => (
            <View
              style={{
                backgroundColor: focused
                  ? theme.colors.activeColor
                  : "transparent",
                borderRadius: 8,
                width: 40,
                height: 36,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Icon
                name={focused ? "homeFill" : "home"}
                color={focused ? "black" : "greyMedium2"}
                size={18}
              />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="second"
        options={{
          title: "Segunda",
          tabBarIcon: ({ focused }) => (
            <View
              style={{
                backgroundColor: focused
                  ? theme.colors.activeColor
                  : "transparent",
                borderRadius: 8,
                width: 40,
                height: 36,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Icon
                name={focused ? "homeFill" : "home"}
                color={focused ? "black" : "greyMedium2"}
                size={18}
              />
            </View>
          ),
        }}
      />
    </Tabs>
  );
};

export default AuthenticatedLayout;
