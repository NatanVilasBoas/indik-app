import RegisterFreeTimeTaste from "@/screens/Register/RegisterFreeTimeTaste";
import { useRouter } from "expo-router";
import React from "react";

const FreeTimeTasteRoute = () => {
  const router = useRouter();

  const handleContinue = () => {
    router.push("/register/food-taste");
  };

  return <RegisterFreeTimeTaste handleContinue={handleContinue} />;
};

export default FreeTimeTasteRoute;
