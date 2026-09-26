import RegisterDrinkTaste from "@/screens/Register/RegisterDrinkTaste";
import { useRouter } from "expo-router";
import React from "react";

const DrinkTasteRoute = () => {
  const router = useRouter();

  const handleContinue = () => {
    router.push("/register/freetime-taste");
  };

  return <RegisterDrinkTaste handleContinue={handleContinue} />;
};

export default DrinkTasteRoute;
