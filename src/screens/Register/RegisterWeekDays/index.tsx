import BaseRadioButton from "@/components/BaseRadioButton";
import CTAButton from "@/components/CTAButton";
import Icon from "@/components/Icon";
import weekDaysOptions from "@/shared/constants/weekdays.json";
import { RegisterScreensBaseProps } from "@/shared/interfaces/registerScreens";
import React, { useState } from "react";
import { Container, DaysContainer, Title, TitleBold } from "./styles";

const RegisterWeekDays = ({ handleContinue }: RegisterScreensBaseProps) => {
  const [checkedDays, setCheckedDays] = useState<string[]>([]);
  const buttonDisabled = !checkedDays.length;
  const weekDays = [...weekDaysOptions.options].reverse();

  const handleDayChange = (day: string) => {
    if (checkedDays.includes(day)) {
      setCheckedDays(checkedDays.filter((d) => d !== day));
    } else {
      setCheckedDays([...checkedDays, day]);
    }
  };

  return (
    <Container>
      <Title>
        Quais são os <TitleBold>dias</TitleBold> que você sai com{" "}
        <TitleBold>mais frequência</TitleBold>
      </Title>
      <DaysContainer>
        {weekDays.map((day) => (
          <BaseRadioButton
            key={day.id}
            label={day.name}
            onToggle={() => handleDayChange(day.value)}
            selected={checkedDays.includes(day.value)}
          />
        ))}
      </DaysContainer>
      <CTAButton onPress={handleContinue} disabled={buttonDisabled}>
        <Icon
          name="arrowRight"
          color={buttonDisabled ? "white" : "primaryDark"}
        />
      </CTAButton>
    </Container>
  );
};

export default RegisterWeekDays;
