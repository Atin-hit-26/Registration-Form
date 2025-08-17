import *as Yup from "yup";

const pattern="[A-Za-z\s]+";

export const signUpSchema=Yup.object({

    name:Yup.string().min(2).max(16).matches(pattern,"Name must contain charecter").required("Please enter your name"),
    age:Yup.number().positive().integer().min(18, "Age must be at least 18").max(30, "Age must be at most 30").required("Please enter your age"),
    email:Yup.string().email().required("Please enter your email"),
    course:Yup.string().required("Please select the course"),


})