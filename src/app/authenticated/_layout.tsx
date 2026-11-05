import Icon from "@/components/Icon";
import { TabBar } from "@/components/TabBar";
import { Tabs } from "expo-router";
import React from "react";

const AuthenticatedLayout = () => {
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
              color={focused ? "black" : "greyMedium2"}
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
              color={focused ? "black" : "greyMedium2"}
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
              color={focused ? "black" : "greyMedium2"}
              size={20}
            />
          ),
        }}
      />
    </Tabs>
  );
};

export default AuthenticatedLayout;
