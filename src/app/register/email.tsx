import { useRouter } from "expo-router";

import RegisterEmail from "@/screens/Register/RegisterEmail";

const RegisterEmailRoute = () => {
  const router = useRouter();

  const handleContinue = () => {
    router.push("/register/verify-email");
  };

  return <RegisterEmail handleContinue={handleContinue} />;
};

export default RegisterEmailRoute;
