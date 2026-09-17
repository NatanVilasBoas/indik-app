import { useRouter } from "expo-router";

import RegisterBirthDate from "@/screens/Register/RegisterBirthDate";

const RegisterBirthDateRoute = () => {
  const router = useRouter();

  const handleContinue = () => {
    // router.push("/register/verify-email");
  };

  return <RegisterBirthDate handleContinue={handleContinue} />;
};

export default RegisterBirthDateRoute;
