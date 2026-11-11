import { useState } from "react";
import SocialLogin from "./SocialLogin.jsx";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const UserRegistrationForm = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [isTermsAccepted, setIsTermsAccepted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submitHandler = async (e) => {
    e.preventDefault();
    setError("");

    if (!isTermsAccepted) {
      alert("Please accept Terms & conditions");
      return;
    }

    const newUser = {
      username: username,
      email: email,
      password: password,
      phone: phone,
      termsAccepted: isTermsAccepted,
    };

    try {
      setLoading(true);
      const response = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/users/register`,
        newUser,
      );

      if (response.status === 201 || response.status === 200) {
        const data = response.data;
        if (data.token) {
          localStorage.setItem("token", data.token);
        }
        navigate("/login");
      }

      setUsername("");
      setPassword("");
      setPhone("");
      setEmail("");
      setIsTermsAccepted(false);
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center border border-white/10 w-full max-w-lg shadow-2xl text-white bg-[#1f2937]/90 backdrop-blur-md gap-4 rounded-xl p-8 z-10">
      <h1 className="text-4xl font-bold tracking-wider" style={{ fontFamily: "Metrophobic" }}>
        NEON VELOCITY
      </h1>
      <p className="text-sm">Initiate System Access</p>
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
          <label htmlFor="reg-username" className="text-xs uppercase text-white/70">Username: </label>
          <input
            type="text"
            id="reg-username"
            value={username}
            placeholder="Enter codename"
            required
            onChange={(e) => setUsername(e.target.value)}
            className="rounded-lg border border-white/10 p-3 bg-white/10 text-white placeholder-white/40 focus:outline-none focus:border-cyan-400"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="reg-email" className="text-xs uppercase text-white/70">Email: </label>
          <input
            type="email"
            id="reg-email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter secure email"
            required
            className="rounded-lg border border-white/10 p-3 bg-white/10 text-white placeholder-white/40 focus:outline-none focus:border-cyan-400"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="reg-password" className="text-xs uppercase text-white/70">Password: </label>
            <input
              type="password"
              id="reg-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter security key"
              name="password"
              required
              className="rounded-lg border border-white/10 p-3 bg-white/10 text-white placeholder-white/40 focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="reg-phone" className="text-xs uppercase text-white/70">Phone No: </label>
            <input
              type="tel"
              id="reg-phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter Phone number"
              className="rounded-lg border border-white/10 p-3 bg-white/10 text-white placeholder-white/40 focus:outline-none focus:border-cyan-400"
            />
          </div>
        </div>

        <div className="flex items-center text-sm gap-2">
          <input
            id="reg-terms"
            checked={isTermsAccepted}
            onChange={(e) => setIsTermsAccepted(e.target.checked)}
            type="checkbox"
            className="cursor-pointer size-4"
          />
          <label htmlFor="reg-terms" className="text-xs text-white/80 cursor-pointer">
            I acknowledge the{" "}
            <span className="text-cyan-400 underline">
              Terms & Conditions
            </span>{" "}
            and operational protocols.
          </label>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="p-3.5 bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold rounded-lg transition-colors active:scale-98 cursor-pointer disabled:opacity-50"
          style={{ fontFamily: "Metrophobic" }}
        >
          {loading ? "Registering..." : "INITIATE ONBOARDING"}
        </button>
      </form>

      <div
        className="h-px w-full bg-linear-to-r from-transparent via-gray-400 to-transparent"
      ></div>

      <p className="text-sm" style={{ fontFamily: "Metrophobic" }}>
        Already registered?{" "}
        <Link to="/login" className="text-cyan-400 hover:underline cursor-pointer">
          Login Here
        </Link>
      </p>
    </div>
  );
};

export default UserRegistrationForm;
