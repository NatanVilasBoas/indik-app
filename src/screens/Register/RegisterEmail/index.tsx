import BaseInput from "@/components/BaseInput";
import CTAButton from "@/components/CTAButton";
import Icon from "@/components/Icon";
import { RegisterScreensBaseProps } from "@/shared/interfaces/registerScreens";
import { useState } from "react";
import { View } from "react-native";
import {
  Container,
  OptionButton,
  OptionButtonText,
  Title,
} from "./styles";

const RegisterEmail = ({ handleContinue }: RegisterScreensBaseProps) => {
  const [email, setEmail] = useState("");

  const buttonDisabled = !email.includes("@") || !email.includes(".");

  const handleOptionPress = (option: string) => {
    const emailPrefix = email.split("@")[0] || "";
    setEmail(emailPrefix + option);
  };

  const handleContinue = () => {
    // router.push("/proximaTela");
  };

  return (
    <Container>
      <Title>Informe seu e-mail</Title>
      <View style={{ marginTop: 16 }}>
        <BaseInput
          placeholder="seuemail@gmail.com"
          value={email}
          onChangeText={setEmail}
        />

        <View style={{ flexDirection: "row", gap: 8, marginTop: 8 }}>
          <OptionButton onPress={() => handleOptionPress("@gmail.com")}>
            <OptionButtonText>@gmail.com</OptionButtonText>
          </OptionButton>
          <OptionButton onPress={() => handleOptionPress("@hotmail.com")}>
            <OptionButtonText>@hotmail.com</OptionButtonText>
          </OptionButton>
          <OptionButton onPress={() => handleOptionPress("@outlook.com")}>
            <OptionButtonText>@outlook.com</OptionButtonText>
          </OptionButton>
        </View>
      </View>
      <CTAButton onPress={handleContinue} disabled={buttonDisabled}>
        <Icon
          name="arrowRight"
          color={buttonDisabled ? "white" : "primaryDark"}
        />
      </CTAButton>
    </Container>
  );
};

export default RegisterEmail;