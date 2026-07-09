import * as yup from "yup";

export const schema = yup.object({
  name: yup
    .string()
    .required("Name is required"),

  email: yup
    .string()
    .email("Invalid Email")
    .required("Email is required"),

  password: yup
    .string()
    .min(6, "Password must be at least 6 characters"),
  phone: yup
    .string()
    .matches(/^[6-9]\d{9}$/, "Phone number must be 10 digits")
    .required("Phone is required"),

  address: yup
    .string()
    .required("Address is required"),
});