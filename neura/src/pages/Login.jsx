import React, { useState } from "react";
import "./Login.css";
import { FaUserMd } from "react-icons/fa";
import { FiEye, FiEyeOff } from "react-icons/fi";
import API from "../api/axiosConfig";

function Login() {

  const [showPassword, setShowPassword] = useState(false);

  // Added for backend connection
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");


  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      const response = await API.post("/login", {
        email: email,
        password: password,
      });

      console.log(response.data);

      alert("Login Successful!");

    } catch (error) {

      console.error(error);

      alert("Invalid Email or Password");

    }
  };


  return (
    <div className="login-container">

      <div className="login-card">

        <div className="logo">
          <FaUserMd />
        </div>

        <h1>NEURAHEALTH</h1>

        <p>AI Powered Preventive Healthcare</p>


        <form onSubmit={handleLogin}>


          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />


          <div className="password-box">

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />


            <span
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FiEyeOff /> : <FiEye />}
            </span>


          </div>


          <button type="submit">
            Login
          </button>


        </form>


        <div className="bottom">

          <a href="#">Forgot Password?</a>


          <p>
            Don't have an account?
            <a href="/register"> Register</a>
          </p>


        </div>


      </div>

    </div>
  );
}

export default Login;