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
