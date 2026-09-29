import RegisterWeekDays from "@/screens/Register/RegisterWeekDays";
import { useRouter } from "expo-router";
import React from "react";

const WeekDaysPreferencesRoute = () => {
  const router = useRouter();

  const handleContinue = () => {
    router.push("/register/food-taste");
  };

  return <RegisterWeekDays handleContinue={handleContinue} />;
};

export default WeekDaysPreferencesRoute;
