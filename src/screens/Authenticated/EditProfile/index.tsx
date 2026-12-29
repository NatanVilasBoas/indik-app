import BaseButton from "@/components/BaseButton";
import BaseInput from "@/components/BaseInput";
import Icon from "@/components/Icon";
import { userSubtitleMock } from "@/shared/mocks/profile";
import type { PreferencesState } from "@/store/types";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import { Platform, type ScrollViewInstance, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import { useTheme } from "styled-components/native";
import TasteRow from "./components/TasteRow";
import { useEditProfile } from "./hooks/useEditProfile";
import {
  BackButton,
  BasicData,
  Container,
  ErrorText,
  Field,
  Footer,
  Header,
  HeaderTitle,
  Section,
  SectionTitle,
  Sheet,
  SheetContent,
  UserInfo,
  UserName,
  UserSubtitle,
} from "./styles";
import { tastes } from "./tastes";

const EditProfile = () => {
  const theme = useTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const {
    name,
    birthDate,
    preferences,
    errors,
    changeName,
    changeBirthDate,
    toggleTaste,
    save,
  } = useEditProfile();
  const [expandedTaste, setExpandedTaste] = useState<
    keyof PreferencesState | null
  >(null);

  const scrollRef = useRef<ScrollViewInstance>(null);

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/authenticated/profile");
    }
  };

  const handleSave = () => {
    if (!save()) {
      // Os campos com erro ficam no topo e podem estar fora da tela.
      scrollRef.current?.scrollTo({ y: 0, animated: true });
      return;
    }

    // TODO: tirar o text2 quando a API salvar o perfil de verdade.
    Toast.show({
      type: "success",
      text1: "Perfil atualizado",
      text2: "Por enquanto, vale só até fechar o app.",
    });
    handleBack();
  };

  return (
    <Container behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <LinearGradient
        colors={[
          theme.colors.editProfileHeaderStart,
          theme.colors.editProfileHeaderEnd,
        ]}
        locations={[0.3, 1]}
        style={[StyleSheet.absoluteFill, { height: 293 + insets.top }]}
      />
      <Header style={{ paddingTop: insets.top + 16 }}>
        <BackButton
          accessibilityRole="button"
          accessibilityLabel="Voltar"
          onPress={handleBack}
        >
          <Icon name="arrowLeft" size={16} color="icon" />
        </BackButton>
        <HeaderTitle>Editar perfil</HeaderTitle>
      </Header>

      <Sheet>
        <SheetContent ref={scrollRef}>
          <UserInfo>
            {/* TODO: trocar a foto ao tocar, quando a API aceitar imagem. */}
            <Icon name="avatarEdit" size={86} />
            <UserName numberOfLines={1}>{name}</UserName>
            <UserSubtitle>{userSubtitleMock}</UserSubtitle>
          </UserInfo>

          <Section>
            <SectionTitle>Dados básicos</SectionTitle>
            <BasicData>
              <Field>
                <BaseInput
                  label="Nome"
                  placeholder="Digite seu nome aqui"
                  value={name}
                  onChangeText={changeName}
                  autoCapitalize="words"
                  autoComplete="name"
                  textContentType="name"
                />
                {errors.name && <ErrorText>{errors.name}</ErrorText>}
              </Field>
              <Field>
                <BaseInput
                  label="Data de nascimento"
                  placeholder="00/00/0000"
                  value={birthDate}
                  onChangeText={changeBirthDate}
                  keyboardType="number-pad"
                  rightIcon={
                    <Icon
                      name="calendar"
                      size={20}
                      color="editProfileCalendarIcon"
                    />
                  }
                />
                {errors.birthDate && <ErrorText>{errors.birthDate}</ErrorText>}
              </Field>
            </BasicData>
          </Section>

          <Section>
            <SectionTitle>Seus gostos</SectionTitle>
            {tastes.map((taste) => (
              <TasteRow
                key={taste.key}
                taste={taste}
                selected={preferences[taste.key]}
                expanded={expandedTaste === taste.key}
                onToggleExpanded={() =>
                  setExpandedTaste((current) =>
                    current === taste.key ? null : taste.key,
                  )
                }
                onToggleOption={(value) => toggleTaste(taste.key, value)}
              />
            ))}
          </Section>
        </SheetContent>

        <Footer style={{ paddingBottom: Math.max(insets.bottom, 24) }}>
          <BaseButton
            title="Salvar"
            variant={theme.mode === "dark" ? "secondary" : "primary"}
            onPress={handleSave}
          />
        </Footer>
      </Sheet>
    </Container>
  );
};

export default EditProfile;
