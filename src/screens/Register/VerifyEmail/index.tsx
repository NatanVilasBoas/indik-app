import React from "react";

import CTAButton from "@/components/CTAButton";
import Icon from "@/components/Icon";
import { RegisterScreensBaseProps } from "@/shared/interfaces/registerScreens";
import { Container, InfoText, InfoTextBold, Title, TitleBold } from "./styles";

const VerifyEmail = ({ handleContinue }: RegisterScreensBaseProps) => {
  const buttonDisabled = false;
  return (
    <Container>
      <Title>
        Verifique seu <TitleBold>e-mail</TitleBold>
      </Title>
      <InfoText>
        Enviamos um código de verificação para o seu e-mail{" "}
        <InfoTextBold>“k***te@gmail.com”</InfoTextBold>. Insira o código para
        continuar.
      </InfoText>
      <CTAButton onPress={handleContinue} disabled={buttonDisabled}>
        <Icon
          name="arrowRight"
          color={buttonDisabled ? "white" : "primaryDark"}
        />
      </CTAButton>
    </Container>
  );
};

export default VerifyEmail;
