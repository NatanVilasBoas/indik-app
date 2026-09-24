import RegisterMusicTaste from "@/screens/Register/RegisterMusicTaste";
import { useRouter } from "expo-router";
import React from "react";

const MusicTasteRoute = () => {
  const router = useRouter();

  const handleContinue = () => {
    router.push("/register/music-taste");
  };

  return <RegisterMusicTaste handleContinue={handleContinue} />;
};

export default MusicTasteRoute;
