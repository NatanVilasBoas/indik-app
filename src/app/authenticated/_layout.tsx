import Header from "@/components/Header";
import { Stack } from "expo-router";
import React from "react";

const AuthenticatedLayout = () => {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="home"
        options={{ headerShown: false, header: () => <Header /> }}
      />
    </Stack>
  );
};

export default AuthenticatedLayout;
