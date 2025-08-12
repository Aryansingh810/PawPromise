import * as Yup from "yup";
 
 
 const otpvalidation = () => {
   return (
     Yup.object({
           mobile: Yup.string()
             .matches(/^[0-9]{10}$/, "Enter a valid 10-digit number")
             .required("Mobile number is required"),
         })
   )
 }
 
 export default otpvalidation