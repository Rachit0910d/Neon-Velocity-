import React, { useState } from "react";
import bg from "../assets/screen1.png";
import { Link } from "react-router-dom";
import { ArrowLeft, Mail } from "lucide-react";
import axios from "axios";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
        if (!email) {
      alert("Please enter your email");
      return;
    }
    // Simulating API call for forgot password
    console.log(email);

    const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/users/forgot-password`, {email}, {
        withCredentials: true
    });

    } catch (error) {
        console.log(error);
    }

    setIsSubmitted(true);
  };

  return (
    <div
      className="bg-no-repeat flex justify-center items-center bg-border-0 bg-cover bg-center min-h-screen"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="flex flex-col items-center border border-white/10 w-120 shadow-2xl text-white bg-[#1f2937] gap-4 rounded-xl p-10 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r via-red-200"></div>
        
        <h1
          className="text-4xl font-bold mt-2"
          style={{ fontFamily: "Metrophobic" }}
        >
          NEON VELOCITY
        </h1>
        <p className="pt-2 pb-2 text-sm text-gray-300" style={{ fontFamily: "Geist" }}>Password Recovery Protocol</p>
        <div className="h-px w-full bg-linear-to-r from-transparent via-gray-400 to-transparent mb-4"></div>

        {!isSubmitted ? (
          <form
            onSubmit={submitHandler}
            className="flex flex-col gap-5 w-full"
            style={{ fontFamily: "Metrophobic" }}
          >
            <div className="text-sm text-gray-300 text-center mb-2" style={{ fontFamily: "Geist" }}>
              Enter your registered email address to receive instructions on how to reset your security key.
            </div>

            <div className="flex flex-col relative group">
              <label htmlFor="email" className="mb-1 text-sm text-gray-300">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-400 group-focus-within:text-blue-400 transition-colors" />
                </div>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter secure email"
                  className="w-full rounded shadow-white shadow p-3 pl-10 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-[#4b5563] transition-all"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="p-4 bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 w-full border-none shadow-black shadow-inner active:scale-95 cursor-pointer rounded text-white font-bold tracking-wider transition-all mt-2"
              style={{ fontFamily: "Metrophobic" }}
            >
              SEND RESET LINK
            </button>
          </form>
        ) : (
          <div className="flex flex-col items-center gap-4 w-full py-6">
            <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mb-2">
              <Mail className="h-8 w-8 text-black" />
            </div>
            <h2 className="text-xl font-bold italic text-primary/70" style={{ fontFamily: "Metrophobic" }}>Transmission Sent</h2>
            <p className="text-center text-gray-300 text-sm px-4" style={{ fontFamily: "Geist" }}>
              We've sent recovery instructions to <span className="text-blue-500 font-semibold">{email}</span>. Please check your inbox.
            </p>
          </div>
        )}

        <div className="h-px w-full bg-linear-to-r from-transparent via-gray-400 to-transparent mt-4 mb-2"></div>

        <Link
          to="/login"
          className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 hover:underline transition-colors"
          style={{ fontFamily: "Geist" }}
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Login
        </Link>
      </div>
    </div>
  );
};

export default ForgotPassword;