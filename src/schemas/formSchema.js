import * as yup from "yup";

export const personalInfoSchema = yup.object().shape({
  fullName: yup
    .string()
    .required("Full name is required")
    .min(3, "Name must be at least 3 characters"),
  email: yup
    .string()
    .required("Email is required")
    .email("Please enter a valid email address"),
  phone: yup
    .string()
    .required("Phone number is required")
    .matches(/^[0-9]{10}$/, "Phone number must be 10 digits"),
});

export const addressSchema = yup.object().shape({
  street: yup
    .string()
    .required("Street address is required"),
  city: yup
    .string()
    .required("City is required"),
  zipCode: yup
    .string()
    .required("Zip code is required")
    .matches(/^[0-9]{5}$/, "Zip code must be 5 digits"),
  country: yup
    .string()
    .required("Country is required"),
});