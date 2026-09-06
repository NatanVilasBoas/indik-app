import { Slot, usePathname } from "expo-router";

import RegisterScreen from "@/components/RegisterScreen";

const stepByRoute: Record<string, number> = {
  email: 1,
  "verify-email": 2,
  name: 3,
};

const RegisterLayout = () => {
  const pathname = usePathname();

  const currentRoute = pathname.split("/").pop() ?? "";

  const currentStep = stepByRoute[currentRoute] ?? 1;

  return (
    <RegisterScreen currentStep={currentStep} totalSteps={10}>
      <Slot />
    </RegisterScreen>
  );
};

export default RegisterLayout;
