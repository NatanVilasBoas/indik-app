import GradientText from "@/components/GradientText";
import Icon, { IconName } from "@/components/Icon";
import { userSubtitleMock } from "@/shared/mocks/profile";
import { useAppSelector } from "@/store/hooks";
import { LinearGradient } from "expo-linear-gradient";
import { Href, useRouter } from "expo-router";
import React from "react";
import { ActivityIndicator, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "styled-components/native";
import AppearanceRow from "./components/AppearanceRow";
import { useLogout } from "./hooks/useLogout";
import {
  ActionButton,
  ActionIcon,
  ActionLabel,
  ActionsRow,
  Avatar,
  AvatarInitials,
  Card,
  CardDescription,
  CardHeader,
  CardPressable,
  CardTitle,
  Container,
  Content,
  DAY_ITEM_SIZE,
  DayItem,
  DayLabel,
  DaysRow,
  HeaderCard,
  HeaderTitle,
  HeaderTitleRow,
  MenuItem,
  TopSection,
  UserInfo,
  UserName,
  UserSubtitle,
} from "./styles";

interface Option {
  label: string;
  icon: IconName;
  /** Tela aberta ao tocar. Sem ela, o botão ainda não faz nada. */
  href?: Href;
}

const actions: Option[] = [
  { label: "Editar", icon: "edit", href: "/edit-profile" },
  { label: "Histórico", icon: "history" },
  { label: "Favoritos", icon: "heartOutline" },
];

const menuItems: Option[] = [
  { label: "Minha conta", icon: "user" },
  { label: "Segurança", icon: "shield" },
  { label: "Duvidas do app", icon: "question" },
];

const weekDays = ["D", "S", "T", "Q", "Q", "S", "S"];

// TODO: trocar pelos dados do usuário quando a API expuser essas informações.
const outingDaysMock = [2, 5, 6];

const getInitials = (firstName?: string, lastName?: string) =>
  `${firstName?.[0] ?? ""}${lastName?.[0] ?? ""}`.toUpperCase();

const Profile = () => {
  const theme = useTheme();
  const router = useRouter();
  const user = useAppSelector((state) => state.auth.user);
  const { logout, isLoading } = useLogout();

  const fullName = [user?.firstName, user?.lastName].filter(Boolean).join(" ");
  const isDark = theme.mode === "dark";

  return (
    <SafeAreaView
      edges={["top", "left", "right"]}
      style={{
        flex: 1,
        backgroundColor: isDark
          ? theme.colors.background
          : theme.palette.primaryBlue,
      }}
    >
      <Container>
        <TopSection>
          <LinearGradient
            colors={
              isDark
                ? [theme.colors.background, theme.palette.primaryBlue]
                : [theme.palette.primaryBlue, theme.colors.background]
            }
            locations={isDark ? [0.6, 1] : [0, 0.9]}
            style={StyleSheet.absoluteFill}
          />
          <HeaderCard>
            <LinearGradient
              colors={[
                theme.colors.profileHeaderStart,
                theme.colors.profileHeaderEnd,
              ]}
              style={StyleSheet.absoluteFill}
            />
            <HeaderTitleRow>
              <HeaderTitle>Perfil</HeaderTitle>
            </HeaderTitleRow>
            <UserInfo>
              <Avatar>
                <AvatarInitials>
                  {getInitials(user?.firstName, user?.lastName)}
                </AvatarInitials>
              </Avatar>
              <UserName>{fullName}</UserName>
              <UserSubtitle>{userSubtitleMock}</UserSubtitle>
            </UserInfo>
            <ActionsRow>
              {actions.map(({ label, icon, href }) => (
                <ActionButton
                  key={label}
                  accessibilityRole="button"
                  onPress={href ? () => router.push(href) : undefined}
                >
                  <ActionIcon>
                    <Icon
                      name={icon}
                      size={icon === "heartOutline" ? 22 : 20}
                      color="icon"
                      strokeWidth={1.5}
                    />
                  </ActionIcon>
                  <ActionLabel>{label}</ActionLabel>
                </ActionButton>
              ))}
            </ActionsRow>
          </HeaderCard>
        </TopSection>

        <Content>
          <Card>
            <CardPressable accessibilityRole="button">
              <CardHeader>
                <Icon name="mapSearch" size={20} color="icon" />
                <CardTitle>Ache o local perfeito</CardTitle>
                <Icon name="chevronRight" size={12} color="textSubtle" />
              </CardHeader>
              <CardDescription>
                Complete seu perfil para que possamos achar locais que são a sua
                cara
              </CardDescription>
            </CardPressable>
          </Card>

          <Card>
            <CardPressable accessibilityRole="button">
              <CardHeader>
                <Icon name="calendarLove" size={20} color="icon" />
                <CardTitle>Dias que você costuma sair</CardTitle>
                <Icon name="chevronRight" size={12} color="textSubtle" />
              </CardHeader>
              <DaysRow>
                {weekDays.map((day, index) => {
                  const selected = outingDaysMock.includes(index);
                  const gradient = theme.gradients.dayItemSelectedText;

                  return (
                    <DayItem key={index} $selected={selected}>
                      {selected && gradient ? (
                        <GradientText
                          colors={gradient}
                          fontSize={theme.fonts.sizeTiny}
                          fontFamily={theme.fonts.DMSansBold}
                          width={DAY_ITEM_SIZE}
                          height={DAY_ITEM_SIZE}
                          radius={DAY_ITEM_SIZE / 3}
                        >
                          {day}
                        </GradientText>
                      ) : (
                        <DayLabel $selected={selected}>{day}</DayLabel>
                      )}
                    </DayItem>
                  );
                })}
              </DaysRow>
            </CardPressable>
          </Card>

          <Card>
            {menuItems.map(({ label, icon }, index) => (
              <MenuItem
                key={label}
                accessibilityRole="button"
                $withDivider={index > 0}
              >
                <Icon name={icon} size={20} color="icon" />
                <CardTitle>{label}</CardTitle>
                <Icon name="chevronRight" size={12} color="textSubtle" />
              </MenuItem>
            ))}
            <AppearanceRow />
          </Card>

          <Card>
            <MenuItem
              accessibilityRole="button"
              $withDivider={false}
              disabled={isLoading}
              onPress={logout}
            >
              <Icon name="logout" size={20} color="error2" />
              <CardTitle $danger>Sair da conta</CardTitle>
              {isLoading && (
                <ActivityIndicator size="small" color={theme.colors.danger} />
              )}
            </MenuItem>
          </Card>
        </Content>
      </Container>
    </SafeAreaView>
  );
};

export default Profile;
