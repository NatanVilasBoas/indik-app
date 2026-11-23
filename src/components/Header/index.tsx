import Icon from "@/components/Icon";
import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "styled-components/native";
import { Container, ProgressTrack } from "./styles";

interface HeaderProps {
  currentStep?: number;
  totalSteps?: number;
}

const Header = ({ currentStep, totalSteps }: HeaderProps) => {
  const router = useRouter();
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const showProgress = currentStep !== undefined && totalSteps !== undefined;
  const progress = showProgress ? currentStep / totalSteps : 0;

  const animatedProgress = useSharedValue(progress);

  useEffect(() => {
    animatedProgress.value = withTiming(progress, {
      duration: 400,
    });
  }, [animatedProgress, progress]);

  const animatedProgressStyle = useAnimatedStyle(() => ({
    width: `${animatedProgress.value * 100}%`,
  }));

  return (
    <Container $withProgress={showProgress} style={{ paddingTop: insets.top }}>
      {router.canGoBack() ? (
        <Icon name="arrowLeft" color="icon" onPress={() => router.back()} />
      ) : null}
      {showProgress ? (
        <ProgressTrack>
          <Animated.View
            style={[
              {
                height: "100%",
                borderRadius: 100,
                backgroundColor: theme.colors.progressFill,
              },
              animatedProgressStyle,
            ]}
          />
        </ProgressTrack>
      ) : null}
    </Container>
  );
};

export default Header;
