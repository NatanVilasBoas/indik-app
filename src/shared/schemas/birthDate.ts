import * as yup from "yup";

export const birthDateSchema = yup.object({
  birthDate: yup
    .string()
    .required("Informe sua data de nascimento")
    .test("valid-birth-date", "", function (value) {
      if (!value || value.length !== 10) {
        return this.createError({ message: "Data inválida" });
      }

      const [dayString, monthString, yearString] = value.split("/");
      const day = Number(dayString);
      const month = Number(monthString);
      const year = Number(yearString);

      if (!day || !month || !year) {
        return this.createError({ message: "Data inválida" });
      }

      const date = new Date(year, month - 1, day);

      if (
        date.getFullYear() !== year ||
        date.getMonth() !== month - 1 ||
        date.getDate() !== day
      ) {
        return this.createError({ message: "Data inválida" });
      }

      const today = new Date();
      const minDate = new Date(
        today.getFullYear() - 100,
        today.getMonth(),
        today.getDate(),
      );

      if (date > today) {
        return this.createError({ message: "A data não pode ser futura" });
      }

      const minAgeDate = new Date(
        today.getFullYear() - 18,
        today.getMonth(),
        today.getDate(),
      );

      if (date > minAgeDate) {
        return this.createError({
          message: "Você precisa ter pelo menos 18 anos",
        });
      }

      if (date < minDate) {
        return this.createError({
          message: "A data não pode ser superior a 100 anos",
        });
      }

      return true;
    }),
});
