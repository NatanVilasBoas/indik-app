export const formatBirthDate = (value: string) => {
  const numbersOnly = value.replace(/\D/g, "").slice(0, 8);

  if (numbersOnly.length > 4) {
    return `${numbersOnly.slice(0, 2)}/${numbersOnly.slice(2, 4)}/${numbersOnly.slice(4)}`;
  }

  if (numbersOnly.length > 2) {
    return `${numbersOnly.slice(0, 2)}/${numbersOnly.slice(2)}`;
  }

  return numbersOnly;
};

export const onlyDigits = (value: string) => value.replace(/\D/g, "");

/**
 * Formata um celular brasileiro no padrão "(11) 99999-9999".
 */
export const formatPhone = (value: string) => {
  const digits = onlyDigits(value).slice(0, 11);

  if (digits.length > 7) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  }

  if (digits.length > 2) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  }

  if (digits.length > 0) {
    return `(${digits}`;
  }

  return "";
};

/**
 * Converte uma data "dd/mm/aaaa" para ISO 8601 (meia-noite UTC).
 */
export const birthDateToISO = (value: string) => {
  const [day, month, year] = value.split("/").map(Number);
  return new Date(Date.UTC(year, month - 1, day)).toISOString();
};

/**
 * Converte uma data ISO 8601 para "dd/mm/aaaa". Lê a data em UTC, igual ao
 * `birthDateToISO`, para o fuso não mudar o dia.
 */
export const isoToBirthDate = (value?: string) => {
  const [year, month, day] = (value ?? "").slice(0, 10).split("-");
  return year && month && day ? `${day}/${month}/${year}` : "";
};

/**
 * Separa um nome completo em primeiro nome e sobrenome.
 */
export const splitFullName = (fullName: string) => {
  const [firstName = "", ...rest] = fullName.trim().split(/\s+/);
  return { firstName, lastName: rest.join(" ") };
};

/**
 * Formata um valor em reais sem casas decimais (ex.: 1200 -> "1.200").
 */
export const formatPrice = (value: number) =>
  new Intl.NumberFormat("pt-BR", {
    maximumFractionDigits: 0,
  }).format(Math.floor(value));
