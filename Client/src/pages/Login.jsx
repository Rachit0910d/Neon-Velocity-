import { useState } from "react";
import bg from "../assets/screen1.png";
import { Link, useNavigate } from "react-router-dom";
import SocialLogin from "../components/SocialLogin.jsx";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import {
  loginFailure,
  loginStart,
  loginSuccess,
} from "../features/auth/authSlice.js";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isTermsAccepted, setIsTermsAccepted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const dispatch = useDispatch();
  const { error } = useSelector((state) => state.auth);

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
      setSubmitting(true);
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
    } catch (err) {
      dispatch(loginFailure(err.response?.data?.message || "Login Failed"));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="bg-no-repeat flex justify-center items-center bg-cover bg-center min-h-screen py-10 px-4 relative"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="flex flex-col items-center border border-white/10 w-full max-w-md shadow-2xl text-white bg-[#1f2937]/90 backdrop-blur-md gap-4 rounded-xl p-8 z-10">
        <h1
          className="text-4xl font-bold tracking-wider"
          style={{ fontFamily: "Metrophobic" }}
        >
          NEON VELOCITY
        </h1>
        <p className="text-sm">Welcome Back</p>
        <div className="h-px w-full bg-linear-to-r from-transparent via-gray-400 to-transparent"></div>

        {error && (
          <div className="w-full bg-red-500/20 border border-red-500/40 text-red-300 text-xs px-3 py-2 rounded-lg text-center">
            {error}
          </div>
        )}

        <SocialLogin />

        <form
          onSubmit={submitHandler}
          className="flex flex-col gap-4 w-full"
          style={{ fontFamily: "Metrophobic" }}
        >
          <div className="flex flex-col gap-1">
            <label htmlFor="email" className="text-xs uppercase text-white/70">Email: </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter secure email"
              required
              className="rounded-lg border border-white/10 p-3 bg-white/10 text-white placeholder-white/40 focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="password" className="text-xs uppercase text-white/70">Password: </label>
            <input
              type="password"
              id="password"
              placeholder="Enter security key"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="rounded-lg border border-white/10 p-3 bg-white/10 text-white placeholder-white/40 focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div className="flex justify-end -mt-2">
            <Link
              to="/forgot-password"
              className="text-xs text-cyan-400 hover:text-cyan-300 hover:underline"
            >
              Forgot Password?
            </Link>
          </div>

          <div
            className="flex items-center text-sm gap-2"
          >
            <input
              id="terms"
              checked={isTermsAccepted}
              onChange={(e) => setIsTermsAccepted(e.target.checked)}
              type="checkbox"
              className="cursor-pointer size-4"
            />
            <label htmlFor="terms" className="text-xs text-white/80 cursor-pointer">
              I acknowledge the{" "}
              <span className="text-cyan-400 underline">
                Terms & Conditions
              </span>{" "}
              and operational protocols.
            </label>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="p-3.5 bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold rounded-lg transition-colors active:scale-98 cursor-pointer disabled:opacity-50"
            style={{ fontFamily: "Metrophobic" }}
          >
            {submitting ? "Logging In..." : "Login"}
          </button>
        </form>

        <div
          className="h-px w-full bg-linear-to-r from-transparent via-gray-400 to-transparent"
        ></div>

        <p className="text-sm" style={{ fontFamily: "Metrophobic" }}>
          New User?{" "}
          <Link
            to="/signup"
            className="text-cyan-400 hover:underline cursor-pointer"
          >
            Signup Here
          </Link>
        </p>
      </div>

      <div className="absolute inset-0 bg-linear-to-t from-background via-background/40 to-transparent pointer-events-none"></div>
      <div className="absolute inset-0 bg-linear-to-r from-background/90 via-background/60 to-transparent pointer-events-none"></div>
    </div>
  );
};

export default Login;
