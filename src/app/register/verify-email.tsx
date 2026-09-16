import { useRouter } from "expo-router";

import VerifyEmail from "@/screens/Register/VerifyEmail";

const VerifyEmailRoute = () => {
  const router = useRouter();

  const handleContinue = () => {
    router.push("/register/name");
  };

  return <VerifyEmail handleContinue={handleContinue} />;
};

export default VerifyEmailRoute;
