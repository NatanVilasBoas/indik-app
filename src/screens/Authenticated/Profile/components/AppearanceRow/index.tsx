import BaseRadioButton from "@/components/BaseRadioButton";
import Icon from "@/components/Icon";
import { useThemeMode } from "@/providers/ThemeProvider";
import type { ThemePreference } from "@/shared/theme/themePreferenceStorage";
import React, { useState } from "react";
import { CardTitle, MenuItem } from "../../styles";
import { Chevron, Options, Value } from "./styles";

const options: { value: ThemePreference; label: string }[] = [
  { value: "system", label: "Sistema" },
  { value: "light", label: "Claro" },
  { value: "dark", label: "Escuro" },
];

/** Linha do menu para escolher o tema. As opções abrem logo abaixo dela. */
const AppearanceRow = () => {
  const { preference, setPreference } = useThemeMode();
  const [expanded, setExpanded] = useState(false);
  const current = options.find(({ value }) => value === preference);

  return (
    <>
      <MenuItem
        accessibilityRole="button"
        accessibilityState={{ expanded }}
        $withDivider
        onPress={() => setExpanded((value) => !value)}
      >
        <Icon name="sun" size={20} color="icon" />
        <CardTitle>Aparência</CardTitle>
        <Value>{current?.label}</Value>
        <Chevron $expanded={expanded}>
          <Icon name="chevronRight" size={12} color="textSubtle" />
        </Chevron>
      </MenuItem>
      {expanded && (
        <Options>
          {options.map(({ value, label }) => (
            <BaseRadioButton
              key={value}
              label={label}
              selected={value === preference}
              onToggle={() => setPreference(value)}
            />
          ))}
        </Options>
      )}
    </>
  );
};

export default AppearanceRow;
