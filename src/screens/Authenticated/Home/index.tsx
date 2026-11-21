import Icon from "@/components/Icon";
import TextLogo from "@/components/TextLogo";
import { Store } from "@/shared/interfaces/store";
import theme from "@/shared/theme/theme";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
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

const Home = () => {
  return (
    <SafeAreaView
      edges={["top", "left", "right"]}
      style={{ flex: 1, backgroundColor: theme.colors.primaryBlue }}
    >
      <Container>
        <LinearGradient
          colors={[
            theme.colors.primaryBlue,
            "#4663D6",
            theme.colors.primaryBlueLight,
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
              <Icon name="bell" color="white" size={18} />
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
