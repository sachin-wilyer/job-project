import "./App.css";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";
import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Link } from "react-router-dom";

import Login from "./completedata/Login";
import Signup from "./completedata/Signup";
import Home from "./completedata/Home";
import About from "./completedata/About";
import Services from "./services";
import Setting from "./completedata/setting";

// ✅ PrivateRoute component
const PrivateRoute = ({ children, isAuthenticated }) => {
  return isAuthenticated ? children : <Navigate to="/login" />;
};

const App = () => {
  const [isAuthenticated, setAuthenticated] = useState(() => {
    return localStorage.getItem("isAuthenticated") === "true";
  });

  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <PrivateRoute isAuthenticated={isAuthenticated}>
              <Home setAuthenticated={setAuthenticated} />
            </PrivateRoute>
          }
        />

        <Route
          path="/about"
          element={
            <PrivateRoute isAuthenticated={isAuthenticated}>
              <About setAuthenticated={setAuthenticated} />
            </PrivateRoute>
          }
        />
        <Route
          path="/services"
          element={
            <PrivateRoute isAuthenticated={isAuthenticated}>
              <Services setAuthenticated={setAuthenticated} />
            </PrivateRoute>
          }
        />
        <Route
          path="/settings"
          element={
            <PrivateRoute isAuthenticated={isAuthenticated}>
              <Setting  setAuthenticated={setAuthenticated} />
              
            </PrivateRoute>
          }
        />

        <Route
          path="/login"
          element={<Login setAuthenticated={setAuthenticated} />}
        />
        <Route path="/Signup" element={<Signup />} />
      </Routes>
      <ToastContainer />
    </>
  );
};

export default App;
