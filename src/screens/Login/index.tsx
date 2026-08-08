import BaseButton from "@/components/BaseButton";
import BaseInput from "@/components/BaseInput";
import BasePasswordInput from "@/components/BasePasswordInput";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Image, TouchableOpacity } from "react-native";
import Toast from "react-native-toast-message";
import {
  ButtonContainer,
  Container,
  FormContainer,
  ImageContainer,
  RegisterContainer,
  RegisterText,
  RegisterTextLink,
} from "./styles";

const Login = () => {
  const [email, setEmail] = useState("");
  const router = useRouter();

  const handleLogin = () => {
    Toast.show({
      type: "success",
      text1: "Login realizado com sucesso!",
    });
  };

  const handleRegister = () => {
    router.push("/registerEmail");
  };

  return (
    <Container>
      <ImageContainer>
        <Image source={require("../../../assets/images/logo.png")} />
      </ImageContainer>
      <FormContainer>
        <BaseInput
          placeholder="Usuário ou E-mail"
          value={email}
          onChangeText={(text) => setEmail(text)}
        />
        <BasePasswordInput placeholder="Digite sua senha" />
        <BaseButton variant="link" title="Esqueci minha senha" />
      </FormContainer>
      <ButtonContainer>
        <BaseButton variant="secondary" title="Entrar" onPress={handleLogin} />
        <BaseButton
          variant="ghostLight"
          leftIcon={"google"}
          title="Entrar com Google"
        />
        <BaseButton
          variant="ghostLight"
          leftIcon={"apple"}
          title="Entrar com Apple"
        />
        <RegisterContainer>
          <RegisterText>Ainda não é cadastrado?</RegisterText>
          <TouchableOpacity onPress={handleRegister} activeOpacity={0.7}>
            <RegisterTextLink>Cadastre-se</RegisterTextLink>
          </TouchableOpacity>
        </RegisterContainer>
      </ButtonContainer>
    </Container>
  );
};

export default Login;
