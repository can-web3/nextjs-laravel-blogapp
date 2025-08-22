import * as Yup from "yup";

export const registerValidation = Yup.object({
  username: Yup.string()
    .trim()
    .min(3, "Kullanıcı adı en az 3 karakter olmalı")
    .max(30, "Kullanıcı adı en fazla 30 karakter olabilir")
    .matches(/^[a-zA-Z0-9_.-]+$/, "Sadece harf, rakam, nokta, tire ve alt çizgi kullanabilirsiniz")
    .required("Kullanıcı adı zorunludur"),

  email: Yup.string()
    .trim()
    .email("Geçerli bir e-posta girin")
    .required("E-posta zorunludur"),

  password: Yup.string()
    .min(4, "Parola en az 4 karakter olmalı")
    .max(64, "Parola en fazla 64 karakter olabilir")
    // .matches(/[a-z]/, "Parola en az 1 küçük harf içermeli")
    // .matches(/[A-Z]/, "Parola en az 1 büyük harf içermeli")
    // .matches(/[0-9]/, "Parola en az 1 rakam içermeli")
    // .matches(/[^\w\s]/, "Parola en az 1 özel karakter içermeli")
    .required("Parola zorunludur"),

  repassword: Yup.string()
    .oneOf([Yup.ref("password")], "Parolalar aynı değil")
    .required("Parola tekrarı zorunludur"),
});
