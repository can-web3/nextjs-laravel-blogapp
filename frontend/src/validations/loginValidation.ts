import * as Yup from "yup";

export const loginValidation = Yup.object({
  email: Yup.string()
    .trim()
    .email("Geçerli bir e-posta girin")
    .required("E-posta zorunludur"),

  password: Yup.string()
    .required("Parola zorunludur"),
});
