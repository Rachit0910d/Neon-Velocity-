import React, { useState } from "react";
import bg from "../assets/screen1.png";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Lock, Eye, EyeOff, CheckCircle } from "lucide-react";
import axios from "axios";
const ResetPassword = () => {
  const navigate = useNavigate();
  const {token} = useParams();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const submitHandler = async (e) => {
    e.preventDefault();
    if (!password || !confirmPassword) {
      alert("Please fill in all fields");
      return;
    }
    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    
    // Simulate API call for password reset
    const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/users/reset-password/${token}`, {
      password
    },{
      withCredentials: true
    })
    setIsSuccess(true);
    
    setTimeout(() => {
      navigate("/login");
    }, 3000);
  };

  return (
    <div
      className="bg-no-repeat flex justify-center items-center bg-border-0 bg-cover bg-center min-h-screen"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="flex flex-col items-center border border-white/10 w-120 shadow-2xl text-white bg-[#1f2937] gap-4 rounded-xl p-10 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
        
        <h1
          className="text-4xl font-bold mt-2"
          style={{ fontFamily: "Metrophobic" }}
        >
          NEON VELOCITY
        </h1>
        <p className="pt-2 pb-2 text-sm text-gray-300" style={{ fontFamily: "Geist" }}>Security Key Update</p>
        <div className="h-px w-full bg-linear-to-r from-transparent via-gray-400 to-transparent mb-4"></div>

        {!isSuccess ? (
          <form
            onSubmit={submitHandler}
            className="flex flex-col gap-5 w-full"
            style={{ fontFamily: "Metrophobic" }}
          >
            <div className="text-sm text-gray-300 text-center mb-2" style={{ fontFamily: "Geist" }}>
              Enter your new security key below to regain access to the network.
            </div>

            <div className="flex flex-col relative group">
              <label htmlFor="password" className="mb-1 text-sm text-gray-300">New Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400 group-focus-within:text-blue-400 transition-colors" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter new security key"
                  className="w-full rounded shadow-white shadow p-3 pl-10 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-[#4b5563] transition-all"
                  required
                />
                <button 
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 cursor-pointer"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <div className="flex flex-col relative group">
              <label htmlFor="confirmPassword" className="mb-1 text-sm text-gray-300">Confirm Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400 group-focus-within:text-blue-400 transition-colors" />
                </div>
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  id="confirmPassword"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm new security key"
                  className="w-full rounded shadow-white shadow p-3 pl-10 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-[#4b5563] transition-all"
                  required
                />
                <button 
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 cursor-pointer"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="p-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 w-full border-none shadow-black shadow-inner active:scale-95 cursor-pointer rounded text-white font-bold tracking-wider transition-all mt-2"
              style={{ fontFamily: "Metrophobic" }}
            >
              UPDATE PASSWORD
            </button>
          </form>
        ) : (
          <div className="flex flex-col items-center gap-4 w-full py-6">
            <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mb-2 animate-bounce">
              <CheckCircle className="h-8 w-8 text-green-400" />
            </div>
            <h2 className="text-xl font-bold text-green-400 text-center" style={{ fontFamily: "Metrophobic" }}>
              Security Key Updated Successfully
            </h2>
            <p className="text-center text-gray-300 text-sm px-4" style={{ fontFamily: "Geist" }}>
              Your credentials have been updated. Redirecting to the login portal...
            </p>
          </div>
        )}

        <div className="h-px w-full bg-linear-to-r from-transparent via-gray-400 to-transparent mt-4 mb-2"></div>

        {!isSuccess && (
          <div className="flex justify-center w-full">
             <Link
               to="/login"
               className="text-sm text-blue-400 hover:text-blue-300 hover:underline transition-colors"
               style={{ fontFamily: "Geist" }}
             >
               Return to Login
             </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResetPassword;
