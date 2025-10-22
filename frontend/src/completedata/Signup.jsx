import React from "react";
import axios from "axios";
import { handleError, handleSuccess } from "./utile";
import { signupschema } from "../yup";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { Link, useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      const res = await axios.post(
        "http://localhost:5555/api/register",
        values,
        {
          Credentials: true, // Corrected: use 'withCredentials'
        }
      );

      if (res.data.success) {
        handleSuccess(res.data.message);
        navigate("/login");
      } else {
        handleError(res.data.message);
      }
    } catch (error) {
      handleError("Error: " + (error.response?.data?.message || error.message));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex h-160">
      <div>
        <img className="h-150 w-210" src="/image1.jpg" alt="My website" />
      </div>
      <div className="flex w-100 h-90 mt-30 items-center justify-center p-6">
        <Formik
          initialValues={{ name: "", email: "", password: "" }}
          validationSchema={signupschema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form className="border-gray-200 shadow-md rounded px-8 pt-6 pb-8 border-1 mb-4 w-full">
              <h2 className="text-3xl font-semibold mb-8 text-gray-800">
                Register
              </h2>

              <div className="mb-4">
                <Field
                  name="name"
                  placeholder="Name"
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <ErrorMessage
                  name="name"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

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
                {isSubmitting ? "Registering..." : "Register"}
              </button>

              <h1 className="pt-4 inline-flex">Already have an account?</h1>
              <Link to="/login" className="pl-2 text-blue-400 hover:underline">
                Login
              </Link>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default Signup;
