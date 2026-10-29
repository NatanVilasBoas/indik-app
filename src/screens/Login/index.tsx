import BaseButton from "@/components/BaseButton";
import BaseInput from "@/components/BaseInput";
import BasePasswordInput from "@/components/BasePasswordInput";
import { RootState } from "@/store";
import { RegisterActions } from "@/store/slices/register";
import { useFocusEffect, useRouter } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import { Image, TouchableOpacity } from "react-native";
import Toast from "react-native-toast-message";
import { useDispatch, useSelector } from "react-redux";
import Loading from "../Loading";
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
  const { registerData } = useSelector((state: RootState) => state.register);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const [email, setEmail] = useState("");
  const router = useRouter();

  useFocusEffect(
    useCallback(() => {
      //check if user cancel register flow, to clear register data
      if (registerData.email !== "") {
        dispatch(RegisterActions.clearRegisterData());
      }
    }, [registerData, dispatch]),
  );

  const handleLogin = () => {
    Toast.show({
      type: "success",
      text1: "Login realizado com sucesso!",
    });
    setLoading(true);
  };

  useEffect(() => {
    if (loading) {
      // Simulate a login process
      setTimeout(() => {
        setLoading(false);
        // router.push("/authenticated/home");
      }, 3000);
    }
  }, [loading, router]);

  const handleRegister = () => {
    router.push("/register");
  };

  if (loading) {
    return <Loading />;
  }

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
