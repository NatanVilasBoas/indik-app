import RegisterPassword from "@/screens/Register/RegisterPassword";
import { useRouter } from "expo-router";

const PasswordRoute = () => {
  const router = useRouter();

  const handleContinue = () => {
    router.replace("/");
  };

  return <RegisterPassword handleContinue={handleContinue} />;
};

export default PasswordRoute;
