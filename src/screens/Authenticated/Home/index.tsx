import Icon from "@/components/Icon";
import TextLogo from "@/components/TextLogo";
import {
  bestStoresMock,
  categoriesMock,
  madeForYouMock,
} from "@/shared/mocks/home";
import { palette } from "@/shared/theme/tokens";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Carousel from "./components/Carousel";
import CategoryList from "./components/CategoryList";
import MadeForYou from "./components/MadeForYou";
import SearchInput from "./components/SearchInput";
import {
  Container,
  ContentSection,
  SearchContainer,
  Subtitle,
  Title,
  TitleContainer,
  TopIconRow,
  TopRow,
  TopSection,
} from "./styles";

const Home = () => {
  return (
    <SafeAreaView
      edges={["top", "left", "right"]}
      style={{ flex: 1, backgroundColor: palette.primaryBlue }}
    >
      <Container>
        <TopSection>
          <LinearGradient
            colors={[
              palette.primaryBlue,
              "#4663D6",
              palette.primaryBlueLight,
              "#599CE1",
            ]}
            locations={[0.2, 0.3, 0.9, 1]}
            style={StyleSheet.absoluteFill}
          />
          <TopRow>
            <TextLogo />
            <TopIconRow>
              <Icon name="profileFill" color="white" size={20} />
              <Icon name="bell" color="white" size={18} />
            </TopIconRow>
          </TopRow>
          <TitleContainer>
            <Title>Melhores de Botucatu</Title>
            <Subtitle>Recomendações baseadas na sua manhã</Subtitle>
          </TitleContainer>
          <Carousel data={bestStoresMock} />
        </TopSection>
        <SearchContainer>
          <SearchInput
            onChangeText={() => {}}
            value=""
            placeholder="Busque o que fazer aqui"
          />
        </SearchContainer>
        <ContentSection>
          <CategoryList data={categoriesMock} />
          <MadeForYou data={madeForYouMock} />
        </ContentSection>
      </Container>
    </SafeAreaView>
  );
};

export default Home;
