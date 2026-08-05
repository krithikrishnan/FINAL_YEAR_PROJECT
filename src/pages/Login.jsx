import React, { useState } from "react";
import "./Login.css";
import { FaUserMd } from "react-icons/fa";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Login Successful!");

    navigate("/dashboard");
  };

  return (
    <div className="login-container">

      <div className="login-card">

        <div className="logo">
          <FaUserMd />
        </div>

        <h1>NEURAHEALTH</h1>

        <p>AI Powered Preventive Healthcare</p>

        <form onSubmit={handleSubmit}>

          <input
            type="email"
            placeholder="Email Address"
            required
          />

          <div className="password-box">

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              required
            />

            <span
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FiEyeOff /> : <FiEye />}
            </span>

          </div>

          <button>Login</button>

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