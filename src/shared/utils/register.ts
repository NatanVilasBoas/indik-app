import { CreateUserRequest } from "@/services/types";
import { RegisterData } from "@/store/types";
import { birthDateToISO, onlyDigits, splitFullName } from "./formatters";

/**
 * Monta o payload do POST /user a partir dos dados coletados no fluxo de cadastro.
 */
export const buildCreateUserPayload = (
  registerData: RegisterData,
  password: string,
): CreateUserRequest => {
  const { firstName, lastName } = splitFullName(registerData.name);

  return {
    firstName,
    lastName,
    email: registerData.email.trim().toLowerCase(),
    phone: onlyDigits(registerData.cellphone),
    birthday: birthDateToISO(registerData.birthDate),
    password,
  };
};
