import Icon from "@/components/Icon";
import { TabBar } from "@/components/TabBar";
import { Tabs } from "expo-router";
import React from "react";
import { useTheme } from "styled-components/native";

const AuthenticatedLayout = () => {
  const theme = useTheme();
  const activeGradient = theme.gradients.tabBarActiveIcon;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
      }}
      tabBar={(props) => <TabBar {...props} />}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Início",
          tabBarIcon: ({ focused }) => (
            <Icon
              name={focused ? "homeFill" : "home"}
              color={focused ? "tabBarActive" : "tabBarInactive"}
              gradient={focused ? activeGradient : null}
              size={20}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="map"
        options={{
          title: "Mapa",
          tabBarIcon: ({ focused }) => (
            <Icon
              name={focused ? "mapFill" : "map"}
              color={focused ? "tabBarActive" : "tabBarInactive"}
              gradient={focused ? activeGradient : null}
              size={20}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Perfil",
          tabBarIcon: ({ focused }) => (
            <Icon
              name={focused ? "profileFill" : "profile"}
              color={focused ? "tabBarActive" : "tabBarInactive"}
              gradient={focused ? activeGradient : null}
              size={20}
            />
          ),
        }}
      />
    </Tabs>
  );
};

export default AuthenticatedLayout;
