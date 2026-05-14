import React, { useState } from "react";
import "./Auth.css";

const Auth = () => {

  /* ================================================= */
  /* STATES */
  /* ================================================= */

  const [isLogin, setIsLogin] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  /* ================================================= */
  /* HANDLE INPUT */
  /* ================================================= */

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  /* ================================================= */
  /* HANDLE SUBMIT */
  /* ================================================= */

  const handleSubmit = (e) => {

  e.preventDefault();

  /* =============================== */
  /* EMPTY FIELD CHECK */
  /* =============================== */

  if (isLogin) {

    if (
      formData.email.trim() === "" ||
      formData.password.trim() === ""
    ) {
      alert("Please fill the empty fields!");
      return;
    }

  } else {

    if (
      formData.name.trim() === "" ||
      formData.email.trim() === "" ||
      formData.password.trim() === "" ||
      formData.confirmPassword.trim() === ""
    ) {
      alert("Please fill the empty fields!");
      return;
    }

    /* PASSWORD MATCH CHECK */

    if (
      formData.password !==
      formData.confirmPassword
    ) {
      alert("Passwords do not match!");
      return;
    }

  }

  /* =============================== */
  /* SUCCESS MESSAGE */
  /* =============================== */

  if (isLogin) {
    alert("Login Successfully!");
  } else {
    alert("Signup Successfully!");
  }

  /* =============================== */
  /* CLEAR FORM */
  /* =============================== */

  setFormData({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

};

  return (

    <div className="authPage">

      <div className="authCard">

        {/* ================================================= */}
        {/* LEFT SIDE */}
        {/* ================================================= */}

        <div className="authLeft">

          <h1>
            Welcome Back
          </h1>

          <p>
            Sign in to continue shopping on our ecommerce platform.
          </p>

          <img
            src="https://cdn-icons-png.flaticon.com/512/891/891419.png"
            alt=""
          />

        </div>

        {/* ================================================= */}
        {/* RIGHT SIDE */}
        {/* ================================================= */}

        <div className="authRight">

          {/* TABS */}
          <div className="authTabs">

            <button
              className={isLogin ? "activeTab" : ""}
              onClick={() => setIsLogin(true)}
            >
              Login
            </button>

            <button
              className={!isLogin ? "activeTab" : ""}
              onClick={() => setIsLogin(false)}
            >
              Sign Up
            </button>

          </div>

          {/* ================================================= */}
          {/* FORM */}
          {/* ================================================= */}

          <form
            className="authForm"
            onSubmit={handleSubmit}
          >

            {!isLogin && (

              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
              />

            )}

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
            />

            {!isLogin && (

              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChange}
              />

            )}

            {/* BUTTON */}
            <button type="submit">

              {isLogin
                ? "Login"
                : "Create Account"}

            </button>

          </form>

          {/* ================================================= */}
          {/* SWITCH TEXT */}
          {/* ================================================= */}

          <p className="switchText">

            {isLogin
              ? "Don't have an account?"
              : "Already have an account?"}

            <span
              onClick={() => setIsLogin(!isLogin)}
            >

              {isLogin
                ? " Sign Up"
                : " Login"}

            </span>

          </p>

        </div>

      </div>

    </div>

  );
};

export default Auth;