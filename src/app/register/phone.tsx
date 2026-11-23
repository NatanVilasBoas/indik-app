import { useRouter } from "expo-router";

import RegisterPhone from "@/screens/Register/RegisterPhone";

const RegisterPhoneRoute = () => {
  const router = useRouter();

  const handleContinue = () => {
    router.push("/register/birthdate");
  };

  return <RegisterPhone handleContinue={handleContinue} />;
};

export default RegisterPhoneRoute;
