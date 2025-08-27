import * as Yup from "yup";

const signupvalidation = Yup.object({
  name: Yup.string()
    .trim()
    .required("Name is required"),
  email: Yup.string()
    .email("Enter a valid email")
    .required("Email is required"),
  mobile: Yup.string()
    .matches(/^[0-9]{10}$/, "Enter a valid 10-digit mobile number")
    .required("Mobile number is required"),
});

export default signupvalidation;
