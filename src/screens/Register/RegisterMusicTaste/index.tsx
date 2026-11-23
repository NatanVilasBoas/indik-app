import BaseChip from "@/components/BaseChip";
import BaseInput from "@/components/BaseInput";
import CTAButton from "@/components/CTAButton";
import Icon from "@/components/Icon";
import { RegisterScreensBaseProps } from "@/shared/interfaces/registerScreens";
import musicOptions from "@/shared/mocks/music-taste-options.json";
import { RegisterActions } from "@/store/slices/register";
import React from "react";
import { View } from "react-native";
import { useDispatch } from "react-redux";
import { Container, OptionsContainer, Title, TitleBold } from "./styles";

const RegisterMusicTaste = ({ handleContinue }: RegisterScreensBaseProps) => {
  const dispatch = useDispatch();
  const [searchText, setSearchText] = React.useState("");
  const [selectedItens, setSelectedItens] = React.useState<string[]>([]);
  const [filteredOptions, setFilteredOptions] = React.useState(
    musicOptions.options,
  );

  const handleSelectItem = (item: string) => {
    if (selectedItens.includes(item)) {
      setSelectedItens(selectedItens.filter((i) => i !== item));
    } else {
      setSelectedItens([...selectedItens, item]);
    }
  };

  const handleSearchChange = (text: string) => {
    setSearchText(text);
    setFilteredOptions(
      musicOptions.options.filter((option) =>
        option.name.toLowerCase().includes(text.toLowerCase()),
      ),
    );
  };

  const handleContinuePress = () => {
    dispatch(
      RegisterActions.setRegisterData({
        musicPreferences: selectedItens,
      }),
    );
    handleContinue();
  };

  const buttonDisabled = selectedItens.length === 0;

  return (
    <Container>
      <Title>
        Escolha seus <TitleBold>estilos musicais </TitleBold>favoritos
      </Title>
      <BaseInput
        leftIcon={
          <View style={{ paddingLeft: 12 }}>
            <Icon name="searchIndika" size={20} color="grey" />
          </View>
        }
        placeholder="Busque por estilos musicais"
        value={searchText}
        onChangeText={handleSearchChange}
      />
      <OptionsContainer>
        {filteredOptions.map((option) => (
          <BaseChip
            key={option.id}
            label={option.name}
            selected={selectedItens.includes(option.value)}
            onPress={() => handleSelectItem(option.value)}
          />
        ))}
      </OptionsContainer>
      <CTAButton onPress={handleContinuePress} disabled={buttonDisabled}>
        <Icon
          name="arrowRight"
          color={buttonDisabled ? "onDisabled" : "onPrimary"}
        />
      </CTAButton>
    </Container>
  );
};

export default RegisterMusicTaste;
