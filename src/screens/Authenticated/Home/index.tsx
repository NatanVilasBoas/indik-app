import Icon from "@/components/Icon";
import TextLogo from "@/components/TextLogo";
import theme from "@/shared/theme/theme";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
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
