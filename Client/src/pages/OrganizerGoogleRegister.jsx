import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../api/axios.js";

const OrganizerGoogleRegister = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const googleUser = location.state?.googleUser;
  const credential = location.state?.credential;

  const [organizerName, setOrganizerName] = useState(
    googleUser?.name || ""
  );

  const [organizationName, setOrganizationName] = useState("");
  const [mobileNo, setMobileNo] = useState("");
  const [country, setCountry] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [loading, setLoading] = useState(false);

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!credential) {
      alert("Google authentication session has expired.");
      navigate("/organizer-login");
      return;
    }

    if (!termsAccepted) {
      alert("Please accept Terms & Conditions");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post(
        "/organizers/google/register",
        {
          credential,
          organizerName,
          organizationName,
          mobileNo,
          country,
          termsAccepted,
        }
      );

      if (response.status === 201) {
        navigate("/organizer-home");
      }
    } catch (error) {
      console.error(
        "Google organizer registration failed:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
          "Google registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  if (!googleUser || !credential) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0b1120] text-white">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-3">
            Google registration session not found
          </h2>

          <button
            onClick={() => navigate("/organizer-login")}
            className="px-5 py-2 bg-blue-800 rounded-lg cursor-pointer"
          >
            Back to Organizer Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0b1120] text-white flex items-center justify-center p-6">
      <div className="w-full max-w-xl bg-[#111827] rounded-2xl p-8 shadow-2xl border border-white/10">

        <h1 className="text-3xl font-bold mb-2">
          Complete Organizer Registration
        </h1>

        <p className="text-gray-400 mb-8">
          Your Google account has been verified. Complete the remaining
          organization details to create your organizer account.
        </p>

        <div className="flex items-center gap-4 mb-8 p-4 bg-white/5 rounded-lg">
          {googleUser.picture && (
            <img
              src={googleUser.picture}
              alt="Google profile"
              className="w-12 h-12 rounded-full"
            />
          )}

          <div>
            <p className="text-white font-semibold">
              {googleUser.name}
            </p>

            <p className="text-gray-400 text-sm">
              {googleUser.email}
            </p>
          </div>
        </div>

        <form
          onSubmit={submitHandler}
          className="flex flex-col gap-5"
        >

          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Organizer Name
            </label>

            <input
              type="text"
              value={organizerName}
              onChange={(e) => setOrganizerName(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white outline-none focus:border-cyan-500"
              placeholder="Enter organizer name"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Organization Name
            </label>

            <input
              type="text"
              value={organizationName}
              onChange={(e) => setOrganizationName(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white outline-none focus:border-cyan-500"
              placeholder="Enter organization name"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Mobile Number
            </label>

            <input
              type="tel"
              value={mobileNo}
              onChange={(e) => setMobileNo(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white outline-none focus:border-cyan-500"
              placeholder="Enter mobile number"
              required
            />
          </div>

          {/* Country */}
          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Country
            </label>

            <input
              type="text"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white outline-none focus:border-cyan-500"
              placeholder="Enter country"
              required
            />
          </div>

          {/* Terms */}
          <div className="flex items-start gap-3">
            <input
              id="terms"
              type="checkbox"
              checked={termsAccepted}
              onChange={(e) => setTermsAccepted(e.target.checked)}
              className="mt-1 w-4 h-4 cursor-pointer"
            />

            <label
              htmlFor="terms"
              className="text-sm text-gray-400 cursor-pointer"
            >
              I acknowledge and accept the Terms & Conditions.
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-blue-800 hover:bg-blue-700 rounded-lg font-bold tracking-widest cursor-pointer disabled:opacity-50"
          >
            {loading ? "CREATING ACCOUNT..." : "CREATE ORGANIZER ACCOUNT"}
          </button>

        </form>
      </div>
    </div>
  );
};

export default OrganizerGoogleRegister;