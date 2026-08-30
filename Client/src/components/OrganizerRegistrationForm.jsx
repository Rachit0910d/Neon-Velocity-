import React, { useState } from "react";
import SocialLogin from "./SocialLogin.jsx";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import api from "../api/axios.js";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import bg from "../assets/screen.png";

const OrganizerRegistrationForm = () => {
  const navigate = useNavigate();
  const [organizationName, setOrganizationName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isTermsAccepted, setIsTermsAccepted] = useState(false);
  const [mobileNo, setMobileNo] = useState("");
  const [organizerName, setOrganizerName] = useState("");
  const [country, setCountry] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [countryCode, setCountryCode] = useState("+91");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const response = await api.post("/organizers/google", {
        credential: credentialResponse.credential,
      });

      const data = response.data;

      if (data.data?.onboardingRequired) {
        navigate("/organizer-google-register", {
          state: {
            googleUser: data.data.googleUser,
            credential: credentialResponse.credential,
          },
        });
        return;
      }

      navigate("/organizer-home");
    } catch (error) {
      console.error(
        "Google organizer login failed: ",
        error.response?.data || error.message,
      );
      setError(
        error.response?.data?.message ||
          "Google login failed. Please try again!",
      );
    }
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    setError("");

    if (
      !organizerName ||
      !organizationName ||
      !email ||
      !mobileNo ||
      !country ||
      !password ||
      !confirmPassword
    ) {
      return setError("Please fill in all required fields.");
    }

    if (!isTermsAccepted) {
      return setError("Please accept the Terms & Conditions.");
    }

    if (password !== confirmPassword) {
      return setError("Passwords do not match.");
    }

    if (password.length < 6) {
      return setError("Password must be at least 6 characters long.");
    }

    if (mobileNo.length !== 10) {
      return setError("Mobile number must be exactly 10 digits.");
    }

    const newOrganizer = {
      organizerName: organizerName.trim(),
      organizationName: organizationName.trim(),
      email: email.trim(),
      password: password,
      termsAccepted: isTermsAccepted,
      mobileNo: mobileNo.trim(),
      country: country.trim(),
    };

    try {
      setLoading(true);
      const response = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/organizers/register`,
        newOrganizer,
        { withCredentials: true },
      );

      if (response.status === 201) {
        alert(
          "Organization registered successfully! Please login to continue.",
        );
        navigate("/organizer-login");
      }
    } catch (err) {
      const serverError =
        err.response?.data?.message ||
        (err.response?.data?.errors && err.response.data.errors[0]?.message) ||
        "Registration failed. Please try again.";
      setError(serverError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex w-full max-w-6xl mx-auto bg-[#0b1120] rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden border border-white/5 my-8">
      <div className="hidden lg:flex w-5/12 relative">
        <img
          src={bg}
          alt="Background"
          className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#0b1120] via-[#0b1120]/40 to-transparent"></div>

        <div className="relative z-10 p-10 flex flex-col justify-between h-full w-full">
          <div>
            <h1
              className="text-4xl font-bold tracking-widest text-transparent bg-clip-text  bg-blue-700 mb-2"
              style={{ fontFamily: "Metrophobic" }}
            >
              NEON VELOCITY
            </h1>
            <p className="text-cyan-400/60 uppercase tracking-widest text-sm font-semibold">
              Organizer Portal
            </p>
          </div>

          <div className="space-y-6 mb-4">
            <h3
              className="text-2xl text-white font-semibold"
              style={{ fontFamily: "Metrophobic" }}
            >
              Empower Your Tournaments
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Join the elite network of organizers. Manage players, host epic
              brackets, and elevate the competitive gaming scene.
            </p>
          </div>
        </div>
      </div>

      <div className="w-full lg:w-7/12 p-8 md:p-12 bg-[#111827] flex flex-col justify-center relative">
        <div className="mb-8 flex flex-col items-center w-full">
          <h2
            className="text-3xl font-bold mb-2"
            style={{ fontFamily: "Metrophobic" }}
          >
            Initiate System Access
          </h2>
          <p className="text-gray-400 text-sm">
            Register your organization to get started.
          </p>
        </div>

        <div className="flex justify-center items-start w-full">
          <SocialLogin type="organizer" onSuccess={handleGoogleSuccess} />
        </div>

        <div className="flex items-center my-6">
          <div className="grow h-px bg-white/10"></div>
          <span className="px-4 text-xs text-gray-500 uppercase tracking-widest">
            Or register with email
          </span>
          <div className="grow h-px bg-white/10"></div>
        </div>

        <form
          onSubmit={(e) => submitHandler(e)}
          className="flex flex-col gap-6 w-full"
          style={{ fontFamily: "Metrophobic" }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            {/* Basic Details */}
            <div className="flex flex-col gap-5">
              <h3 className="text-sm font-semibold text-cyan-500 uppercase tracking-wider border-b border-white/10 pb-2">
                Basic Details
              </h3>

              <div className="flex flex-col">
                <label
                  htmlFor="organizerName"
                  className="mb-1 text-xs text-gray-400 uppercase tracking-wider"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  id="organizerName"
                  value={organizerName}
                  placeholder="Enter Your Name"
                  onChange={(e) => setOrganizerName(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                />
              </div>

              <div className="flex flex-col">
                <label
                  htmlFor="email"
                  className="mb-1 text-xs text-gray-400 uppercase tracking-wider"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter secure email"
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                />
              </div>

              <div className="flex flex-col">
                <label
                  htmlFor="password"
                  className="mb-1 text-xs text-gray-400 uppercase tracking-wider"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    name="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter security key"
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 pr-12 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2/3 -translate-y-1/2 text-gray-400 hover:text-cyan-400 transition-colors"
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              <div className="flex flex-col">
                <label
                  htmlFor="confirmPassword"
                  className="mb-1 text-xs text-gray-400 uppercase tracking-wider"
                >
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    id="confirmPassword"
                    name="ConfirmPassword"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Again Enter security key"
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 pr-12 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2/3 -translate-y-1/2 text-gray-400 hover:text-cyan-400 transition-colors"
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>
            </div>

            {/* Organization Details */}
            <div className="flex flex-col gap-5">
              <h3 className="text-sm font-semibold text-cyan-500 uppercase tracking-wider border-b border-white/10 pb-2">
                Organization Details
              </h3>

              <div className="flex flex-col">
                <label
                  htmlFor="organizationName"
                  className="mb-1 text-xs text-gray-400 uppercase tracking-wider"
                >
                  Organization Name
                </label>
                <input
                  type="text"
                  id="organizationName"
                  value={organizationName}
                  placeholder="Enter Your Organization"
                  onChange={(e) => setOrganizationName(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                />
              </div>

              <div className="flex flex-col">
                <label
                  htmlFor="mobileNo"
                  className="mb-1 text-xs text-gray-400 uppercase tracking-wider"
                >
                  Phone Number
                </label>
                <div className="flex rounded-lg overflow-hidden border border-white/10 bg-white/5 focus-within:border-cyan-500 focus-within:ring-1 focus-within:ring-cyan-500 transition-all">
                  <select
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    className="px-3 bg-transparent text-gray-300 border-r border-white/10 outline-none cursor-pointer hover:bg-white/5"
                  >
                    <option value="+91" className="bg-gray-800">
                      🇮🇳 +91
                    </option>
                    <option value="+1" className="bg-gray-800">
                      🇺🇸 +1
                    </option>
                    <option value="+44" className="bg-gray-800">
                      🇬🇧 +44
                    </option>
                    <option value="+61" className="bg-gray-800">
                      🇦🇺 +61
                    </option>
                    <option value="+81" className="bg-gray-800">
                      🇯🇵 +81
                    </option>
                    <option value="+971" className="bg-gray-800">
                      🇦🇪 +971
                    </option>
                  </select>
                  <input
                    type="tel"
                    id="mobileNo"
                    value={mobileNo}
                    onChange={(e) =>
                      setMobileNo(e.target.value.replace(/\D/g, ""))
                    }
                    placeholder="Phone number"
                    className="flex-1 p-3 outline-none text-white bg-transparent placeholder-gray-500"
                  />
                </div>
              </div>

              <div className="flex flex-col">
                <label
                  htmlFor="country"
                  className="mb-1 text-xs text-gray-400 uppercase tracking-wider"
                >
                  Country
                </label>
                <input
                  type="text"
                  id="country"
                  value={country}
                  placeholder="Enter Your Country"
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                />
              </div>
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-xs text-center font-medium">
              {error}
            </div>
          )}

          <div className="flex flex-col gap-4 mt-4">
            <div
              className="flex items-start gap-3"
              style={{ fontFamily: "Geist" }}
            >
              <div className="flex items-center h-5">
                <input
                  id="terms"
                  type="checkbox"
                  checked={isTermsAccepted}
                  onChange={(e) => setIsTermsAccepted(e.target.checked)}
                  className="w-4 h-4 rounded bg-white/5 border-gray-500 text-cyan-500 focus:ring-cyan-500 focus:ring-offset-gray-900 cursor-pointer"
                />
              </div>
              <label htmlFor="terms" className="text-sm text-gray-400 ">
                I acknowledge the{" "}
                <a className="text-cyan-400 hover:text-cyan-300  transition-colors underline underline-offset-2">
                  <Link
                    to="/organizer-terms-conditions"
                    className="cursor-pointer"
                  >
                    Terms & Conditions
                  </Link>
                </a>{" "}
                and operational protocols.
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 bg-blue-800 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg font-bold tracking-widest uppercase transition-all active:scale-[0.98]"
            >
              {loading ? "REGISTERING..." : "INITIATE ONBOARDING"}
            </button>
          </div>
        </form>

        <div
          className="mt-8 text-center text-sm text-gray-400"
          style={{ fontFamily: "Metrophobic" }}
        >
          Already registered?{" "}
          <Link
            to="/organizer-login"
            className="text-cyan-400 hover:text-cyan-300 font-semibold transition-colors underline underline-offset-2"
          >
            Login Here
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrganizerRegistrationForm;
