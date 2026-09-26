import RegisterFoodTaste from "@/screens/Register/RegisterFoodTaste";
import { useRouter } from "expo-router";
import React from "react";

const FoodTasteRoute = () => {
  const router = useRouter();

  const handleContinue = () => {
    router.push("/register/drink-taste");
  };

  return <RegisterFoodTaste handleContinue={handleContinue} />;
};

export default FoodTasteRoute;
