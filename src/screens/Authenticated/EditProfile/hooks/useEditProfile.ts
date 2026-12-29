import { birthDateSchema } from "@/shared/schemas/birthDate";
import {
  birthDateToISO,
  formatBirthDate,
  isoToBirthDate,
  splitFullName,
} from "@/shared/utils/formatters";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { AuthActions } from "@/store/slices/auth";
import { PreferencesActions } from "@/store/slices/preferences";
import type { PreferencesState } from "@/store/types";
import { useState } from "react";
import * as yup from "yup";

interface FormErrors {
  name?: string;
  birthDate?: string;
}

const getNameError = (name: string) =>
  splitFullName(name).firstName.length < 2 ? "Informe seu nome" : undefined;

const getBirthDateError = (birthDate: string) => {
  try {
    birthDateSchema.validateSync({ birthDate });
    return undefined;
  } catch (error) {
    return error instanceof yup.ValidationError
      ? error.message
      : "Data inválida";
  }
};

/** Estado, validação e gravação do formulário de editar perfil. */
export const useEditProfile = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const savedPreferences = useAppSelector((state) => state.preferences);

  const [name, setName] = useState(() =>
    [user?.firstName, user?.lastName].filter(Boolean).join(" "),
  );
  const [birthDate, setBirthDate] = useState(() =>
    isoToBirthDate(user?.birthday),
  );
  const [preferences, setPreferences] =
    useState<PreferencesState>(savedPreferences);
  const [errors, setErrors] = useState<FormErrors>({});

  const changeName = (value: string) => {
    setName(value);
    setErrors((current) => ({ ...current, name: undefined }));
  };

  const changeBirthDate = (value: string) => {
    setBirthDate(formatBirthDate(value));
    setErrors((current) => ({ ...current, birthDate: undefined }));
  };

  const toggleTaste = (key: keyof PreferencesState, value: string) => {
    setPreferences((current) => ({
      ...current,
      [key]: current[key].includes(value)
        ? current[key].filter((item) => item !== value)
        : [...current[key], value],
    }));
  };

  /** Devolve `true` se salvou e `false` se algum campo está inválido. */
  const save = () => {
    const nextErrors: FormErrors = {
      name: getNameError(name),
      birthDate: getBirthDateError(birthDate),
    };
    setErrors(nextErrors);

    if (nextErrors.name || nextErrors.birthDate) return false;

    // TODO: enviar para a API quando houver rota de atualizar usuário.
    // Hoje a mudança fica só em memória, até o perfil ser buscado de novo.
    if (user) {
      dispatch(
        AuthActions.setUser({
          ...user,
          ...splitFullName(name),
          birthday: birthDateToISO(birthDate),
        }),
      );
    }
    dispatch(PreferencesActions.setPreferences(preferences));
    return true;
  };

  return {
    name,
    birthDate,
    preferences,
    errors,
    changeName,
    changeBirthDate,
    toggleTaste,
    save,
  };
};
