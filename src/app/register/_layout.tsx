import { Stack, usePathname } from "expo-router";

import RegisterScreen from "@/components/RegisterScreen";

const stepByRoute: Record<string, number> = {
  email: 1,
  "verify-email": 2,
  name: 3,
  phone: 4,
  birthdate: 5,
  "music-taste": 6,
  "food-taste": 7,
  "drink-taste": 8,
  "freetime-taste": 9,
  "weekdays-preferences": 10,
  password: 11,
};

const TOTAL_STEPS = Object.keys(stepByRoute).length;

const RegisterLayout = () => {
  const pathname = usePathname();

  const currentRoute = pathname.split("/").pop() ?? "";

  const currentStep = stepByRoute[currentRoute] ?? 1;

  return (
    <RegisterScreen currentStep={currentStep} totalSteps={TOTAL_STEPS}>
      <Stack
        screenOptions={{
          headerShown: false,
          animation: "slide_from_right",
        }}
      >
        <Stack.Screen name="email" />
        <Stack.Screen name="verify-email" />
        <Stack.Screen name="name" />
        <Stack.Screen name="phone" />
        <Stack.Screen name="birthdate" />
        <Stack.Screen name="music-taste" />
        <Stack.Screen name="food-taste" />
        <Stack.Screen name="drink-taste" />
        <Stack.Screen name="freetime-taste" />
        <Stack.Screen name="weekdays-preferences" />
        <Stack.Screen name="password" />
      </Stack>
    </RegisterScreen>
  );
};

export default RegisterLayout;
