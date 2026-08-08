import Icon from "@/components/Icon";
import { useRouter } from "expo-router";
import React from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Container, ProgressFill, ProgressTrack } from "./styles";

interface HeaderProps {
  currentStep?: number;
  totalSteps?: number;
}

const Header = ({ currentStep, totalSteps }: HeaderProps) => {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const showProgress = currentStep !== undefined && totalSteps !== undefined;
  const progress = showProgress ? currentStep / totalSteps : 0;

  return (
    <Container $withProgress={showProgress} style={{ paddingTop: insets.top }}>
      {router.canGoBack() ? (
        <Icon name="arrowLeft" color="black" onPress={() => router.back()} />
      ) : null}
      {showProgress ? (
        <ProgressTrack>
          <ProgressFill $progress={progress} />
        </ProgressTrack>
      ) : null}
    </Container>
  );
};

export default Header;
