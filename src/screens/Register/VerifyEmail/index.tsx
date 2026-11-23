import React, { useState } from "react";

import BaseTokenInput from "@/components/BaseTokenInput";
import CTAButton from "@/components/CTAButton";
import Icon from "@/components/Icon";
import { RegisterScreensBaseProps } from "@/shared/interfaces/registerScreens";
import {
  ActionContainer,
  Container,
  InfoText,
  InfoTextBold,
  Title,
  TitleBold,
  TokenInputContainer,
} from "./styles";

const VerifyEmail = ({ handleContinue }: RegisterScreensBaseProps) => {
  const [token, setToken] = useState<string[]>(() => new Array(6).fill(""));
  const buttonDisabled = token.includes("") || token.length < 6;

  return (
    <Container>
      <Title>
        Verifique seu <TitleBold>e-mail</TitleBold>
      </Title>
      <TokenInputContainer>
        <BaseTokenInput value={token} onChange={setToken} />
      </TokenInputContainer>
      <InfoText>
        Enviamos um código de verificação para o seu e-mail{" "}
        <InfoTextBold>“k***te@gmail.com”</InfoTextBold>. Insira o código para
        continuar.
      </InfoText>
      <ActionContainer>
        <InfoText
          style={{
            marginBottom: 16,
          }}
        >
          Não recebeu o código?{" "}
          <InfoTextBold onPress={() => console.log("Reenviar código")}>
            Reenviar
          </InfoTextBold>
        </InfoText>
        <CTAButton
          onPress={handleContinue}
          disabled={buttonDisabled}
          isAbsolute={false}
        >
          <Icon
            name="arrowRight"
            color={buttonDisabled ? "onDisabled" : "onPrimary"}
          />
        </CTAButton>
      </ActionContainer>
    </Container>
  );
};

export default VerifyEmail;
