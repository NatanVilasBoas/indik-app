import BaseButton from "@/components/BaseButton";
import BaseInput from "@/components/BaseInput";
import BasePasswordInput from "@/components/BasePasswordInput";
import { useSignInMutation } from "@/services/endpoints/auth";
import { useLazyGetProfileQuery } from "@/services/endpoints/user";
import { getApiErrorMessage } from "@/services/utils/getApiErrorMessage";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { AuthActions } from "@/store/slices/auth";
import { RegisterActions } from "@/store/slices/register";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { Image, TouchableOpacity } from "react-native";
import Toast from "react-native-toast-message";
import { useTheme } from "styled-components/native";
import Loading from "../Loading";
import { useRestoreSession } from "./hooks/useRestoreSession";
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
  const { registerData } = useAppSelector((state) => state.register);
  const dispatch = useAppDispatch();
  const router = useRouter();
  const theme = useTheme();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { isRestoring } = useRestoreSession();
  const [signIn, { isLoading: isSigningIn }] = useSignInMutation();
  const [getProfile, { isFetching: isFetchingProfile }] =
    useLazyGetProfileQuery();

  const isLoading = isRestoring || isSigningIn || isFetchingProfile;
  const loginDisabled = !email.trim() || !password;

  useFocusEffect(
    useCallback(() => {
      //check if user cancel register flow, to clear register data
      if (registerData.email !== "") {
        dispatch(RegisterActions.clearRegisterData());
      }
    }, [registerData, dispatch]),
  );

  const handleLogin = async () => {
    try {
      await signIn({
        email: email.trim().toLowerCase(),
        password,
      }).unwrap();
    } catch (error) {
      Toast.show({
        type: "error",
        text1: "Não foi possível entrar",
        text2: getApiErrorMessage(error, "Verifique seu e-mail e senha."),
      });
      return;
    }

    try {
      await getProfile().unwrap();

      Toast.show({
        type: "success",
        text1: "Login realizado com sucesso!",
      });
      setPassword("");
      router.replace("/authenticated");
    } catch (error) {
      dispatch(AuthActions.logout());
      Toast.show({
        type: "error",
        text1: "Não foi possível carregar seu perfil",
        text2: getApiErrorMessage(error),
      });
    }
  };

  const handleRegister = () => {
    // router.push("/register");
    Toast.show({
      type: "error",
      text1: "Funcionalidade ainda não implementada",
      text2:
        "A tela de registro ainda não foi implementada. Aguarde futuras atualizações.",
    });
  };

  if (isLoading) {
    return <Loading />;
  }

  return (
    <Container>
      <ImageContainer>
        <Image
          source={require("../../../assets/images/logo.png")}
          tintColor={theme.colors.logoTint}
        />
      </ImageContainer>
      <FormContainer>
        <BaseInput
          placeholder="E-mail"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoComplete="email"
          textContentType="emailAddress"
        />
        <BasePasswordInput
          placeholder="Digite sua senha"
          value={password}
          onChangeText={setPassword}
          autoComplete="current-password"
          textContentType="password"
          onSubmitEditing={loginDisabled ? undefined : handleLogin}
        />
        <BaseButton variant="link" title="Esqueci minha senha" />
      </FormContainer>
      <ButtonContainer>
        <BaseButton
          variant="secondary"
          title="Entrar"
          onPress={handleLogin}
          disabled={loginDisabled}
        />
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
