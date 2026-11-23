import Icon from "@/components/Icon";
import TextLogo from "@/components/TextLogo";
import { useThemeMode } from "@/providers/ThemeProvider";
import { Store } from "@/shared/interfaces/store";
import { ThemePreference } from "@/shared/theme/themePreferenceStorage";
import { palette } from "@/shared/theme/tokens";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import Carousel from "./components/Carousel";
import SearchInput from "./components/SearchInput";
import {
  BottomBackground,
  BottomContent,
  Container,
  Subtitle,
  Title,
  TopContent,
  TopIconRow,
  TopRow,
} from "./styles";

const mockStoreData: Store[] = [
  {
    id: "1",
    image:
      "https://images.pexels.com/photos/31089991/pexels-photo-31089991.jpeg",
    name: "Mariazinha",
    address: "Rua Pedro de Almeida Pires, 209",
    category: "Padaria",
    distance: "2km",
    minValue: 40.5,
    maxValue: 120,
  },
  {
    id: "2",
    image:
      "https://images.pexels.com/photos/18090414/pexels-photo-18090414.jpeg",
    name: "Brasa Hamburgueria",
    address: "Av Leonardo Vilas Boas, 3029",
    category: "Hamburgueria",
    distance: "2km",
    minValue: 32,
    maxValue: 80,
  },
  {
    id: "3",
    image:
      "https://images.pexels.com/photos/39422920/pexels-photo-39422920.jpeg",
    name: "Pizzaria do Zé",
    address: "Rua Alberto Santos Dumont, 123",
    category: "Pizzaria",
    distance: "2km",
    minValue: 60,
    maxValue: 120,
  },
];

// Ciclo temporário de teste: Sistema -> Claro -> Escuro -> Sistema.
const nextPreference: Record<ThemePreference, ThemePreference> = {
  system: "light",
  light: "dark",
  dark: "system",
};

const preferenceLabel: Record<ThemePreference, string> = {
  system: "Seguir o sistema",
  light: "Claro",
  dark: "Escuro",
};

const Home = () => {
  const { preference, setPreference } = useThemeMode();

  // TODO: mover a troca de tema para a tela de Perfil/Configurações.
  const handleToggleTheme = () => {
    const next = nextPreference[preference];
    setPreference(next);
    Toast.show({ type: "success", text1: `Tema: ${preferenceLabel[next]}` });
  };

  return (
    <SafeAreaView
      edges={["top", "left", "right"]}
      style={{ flex: 1, backgroundColor: palette.primaryBlue }}
    >
      <Container>
        <LinearGradient
          colors={[
            palette.primaryBlue,
            "#4663D6",
            palette.primaryBlueLight,
            "#599CE1",
          ]}
          locations={[0.2, 0.3, 0.9, 1]}
          style={{
            position: "absolute",
            top: 0,
            width: "100%",
            height: "67%",
          }}
        />
        <BottomBackground />
        <TopContent>
          <TopRow>
            <TextLogo />
            <TopIconRow>
              <Icon name="profileFill" color="white" size={20} />
              <Icon
                name="bell"
                color="white"
                size={18}
                onPress={handleToggleTheme}
              />
            </TopIconRow>
          </TopRow>
          <Title>Melhores de Botucatu</Title>
          <Subtitle>Recomendações baseadas na sua manhã</Subtitle>
          <Carousel data={mockStoreData} />
        </TopContent>
        <BottomContent>
          <SearchInput
            onChangeText={() => {}}
            value=""
            placeholder="Busque o que fazer aqui"
          />
        </BottomContent>
      </Container>
    </SafeAreaView>
  );
};

export default Home;
