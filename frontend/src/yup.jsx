import *as Yup from 'yup';
export const signupschema = Yup.object().shape({
    name:Yup.string().min(3).required("Name is required at least 3"),
    email:Yup.string().email().required("plz required email"),
    password:Yup.string().min(3,"min at least 3").required()
})
export const loginschema = Yup.object().shape({
  email: Yup.string().email().required("plz required email"),
  password: Yup.string().min(3, "min at least 3").required(),
});

