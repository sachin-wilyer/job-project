import React, { useState } from "react";
import axios from "axios";
import { handleError, handleSuccess } from "./utile";
import { Link, useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { loginschema } from "../yup";

const Login = ({setAuthenticated}) => {
  const navigate = useNavigate();

  const handleSubmit = async (values,{setSubmitting}) => {
    try {
      const res = await axios.post("http://localhost:5555/api/login", values, {
        credentials: true, // very very import creadentials
      });

      // ✅ Check success response
      if (res.data.success) {
        handleSuccess(res.data.message);
        setAuthenticated(true);
        setStore(true)
        navigate("/");
      } else {
        handleError(res.data.message);
      }
    } catch (error) {
      handleError("Error: " + (error.response?.data?.message || error.message));
    }finally{
      setSubmitting(false)
    }
  };
  const [store,setStore]=useState(false)
  // After successful login
  localStorage.setItem("isAuthenticated",store);
  

  return (
    <>
      <div className="flex h-160">
        <div className=" ">
          <img className="h-150 w-210" src="/newlogin.png" alt="My website" />
        </div>
        <div className="flex w-100 h-90  mt-30  items-center justify-center     p-6">
          <Formik
            initialValues={{ email: "", password: "" }}
            validationSchema={loginschema}
            onSubmit={handleSubmit}
          >
          {({ isSubmitting }) => (
            <Form className="border-gray-200 shadow-md rounded px-8 pt-6 pb-8 border-1 mb-4 w-full">
              <h2 className="text-3xl font-semibold mb-8 text-gray-800">
              Login
              </h2>


              <div className="mb-4">
                <Field
                  name="email"
                  type="email"
                  placeholder="Email"
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <ErrorMessage
                  name="email"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

              <div className="mb-6">
                <Field
                  name="password"
                  type="password"
                  placeholder="Password"
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <ErrorMessage
                  name="password"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline transition-colors"
              >
                {isSubmitting ? "Login..." : "Login"}
              </button>

              <h1 className="pt-4 inline-flex">Already have an account?</h1>
              <Link to="/Signup" className="pl-2 text-blue-400 hover:underline">
                Signup
              </Link>
            </Form>
          )}
        </Formik>
        </div>
      </div>
    </>
  );
};

export default Login;
