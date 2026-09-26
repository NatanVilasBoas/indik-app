import { Stack, usePathname } from "expo-router";

import RegisterScreen from "@/components/RegisterScreen";

const stepByRoute: Record<string, number> = {
  email: 1,
  "verify-email": 2,
  name: 3,
  birthdate: 4,
  "music-taste": 5,
  "food-taste": 6,
  "drink-taste": 7,
  "freetime-taste": 8,
};

const RegisterLayout = () => {
  const pathname = usePathname();

  const currentRoute = pathname.split("/").pop() ?? "";

  const currentStep = stepByRoute[currentRoute] ?? 1;

  return (
    <RegisterScreen currentStep={currentStep} totalSteps={8}>
      <Stack
        screenOptions={{
          headerShown: false,
          animation: "slide_from_right",
        }}
      >
        <Stack.Screen name="email" />
        <Stack.Screen name="verify-email" />
        <Stack.Screen name="name" />
      </Stack>
    </RegisterScreen>
  );
};

export default RegisterLayout;
