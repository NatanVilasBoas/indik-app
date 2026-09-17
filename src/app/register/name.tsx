import { useRouter } from "expo-router";

import RegisterName from "@/screens/Register/RegisterName";

const RegisterNameRoute = () => {
  const router = useRouter();

  const handleContinue = () => {
    router.push("/register/birthdate");
  };

  return <RegisterName handleContinue={handleContinue} />;
};

export default RegisterNameRoute;
