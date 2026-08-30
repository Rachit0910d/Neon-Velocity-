import React, { useState } from "react";
import bg from "../assets/screen1.png";
import { Link, useNavigate } from "react-router-dom";
import SocialLogin from "../components/SocialLogin";
import axios from "axios";
import { useDispatch } from "react-redux";
import {
  loginFailure,
  loginStart,
  loginSuccess,
} from "../features/auth/authSlice.js";
import { store } from "../app/store.js";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isTermsAccepted, setIsTermsAccepted] = useState(false);
  const dispatch = useDispatch();

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!isTermsAccepted) {
      alert("Please accept Terms & conditions");
      return;
    }

    const userData = {
      email: email,
      password: password,
    };

    try {
      dispatch(loginStart());
      const response = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/users/login`,
        userData,
        {
          withCredentials: true,
        },
      );

      if (response.status === 200) {
        dispatch(loginSuccess(response.data.data.user));
        navigate("/user-home");
      }

      setEmail("");
      setIsTermsAccepted(false);
      setPassword("");
    } catch (error) {
      dispatch(loginFailure(error.response?.data?.message || "Login Failed"));
    }
  };

  return (
    <div
      className="bg-no-repeat flex justify-center items-center bg-border-0 bg-cover bg-center min-h-screen"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="flex flex-col items-center border border-white/10 w-120 shadow-2xl text-white bg-[#1f2937] gap-4 rounded-xl p-10 ">
        <h1
          className="text-4xl font-bold"
          style={{ fontFamily: "Metrophobic" }}
        >
          NEON VELOCITY
        </h1>
        <p className="pt-2 pb-2 text-sm Geist">Welcome Back</p>
        <div className="h-px w-full bg-linear-to-r from-transparent via-gray-400 to-transparent"></div>

        <SocialLogin />

        <form
          onSubmit={(e) => submitHandler(e)}
          className="flex flex-col gap-4"
          style={{ fontFamily: "Metrophobic" }}
        >
          <div className="flex flex-col">
            <label htmlFor="email">Email: </label>
            <input
              type="text"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter secure email"
              className="rounded shadow-white shadow p-3 hover:scale-x-95 bg-white text-[#4b5563]"
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="passowrd">Password: </label>
            <input
              type="password"
              id="password"
              placeholder="Enter security key"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="rounded shadow shadow-white p-3 hover:scale-x-95 bg-white mb-4 text-[#4b5563]"
            />
          </div>

          <div className="flex justify-end -mt-4 mb-2">
            <Link
              to="/forgot-password"
              className="text-sm text-blue-400 hover:text-blue-300 hover:underline"
              style={{ fontFamily: "Geist" }}
            >
              Forgot Password?
            </Link>
          </div>

          <div
            className="flex italic text-sm gap-2"
            style={{ fontFamily: "Geist" }}
          >
            <input
              checked={isTermsAccepted}
              onChange={(e) => setIsTermsAccepted(e.target.checked)}
              type="checkbox"
              className="hover:scale-99 cursor-pointer"
            />
            <p>
              I acknowledge the{" "}
              <a className="text-blue-500 hover:scale-99 cursor-pointer">
                Terms & Conditions
              </a>{" "}
              and operational protocols.
            </p>
          </div>

          <button
            type="submit"
            className="p-4 bg-gray-500 w-full border-none shadow-black shadow-inner active:scale-95 cursor-pointer"
            style={{ fontFamily: "Metrophobic" }}
          >
            Login
          </button>
        </form>

        <div
          className="h-px w-full bg-linear-to-r from-transparent via-gray-400 to-transparent"
          style={{ fontFamily: "Metrophobic" }}
        ></div>

        <p className="text-[16px]" style={{ fontFamily: "Metrophobic" }}>
          New User?{" "}
          <Link
            to="/signup"
            className="text-blue-500 hover:scale-99 cursor-pointer"
          >
            Signup Here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
