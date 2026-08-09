import React from 'react';
import { CiFacebook } from "react-icons/ci";
import { FaGoogle } from "react-icons/fa";
import { GoogleLogin, useGoogleLogin } from '@react-oauth/google';

const SocialLogin = () => {

  const handleGoogleLogin = () =>{
    window.location.href = `${import.meta.env.VITE_BASE_URL}/users/google`;
  }

  const handleFbLogin = () =>{
    window.location.href = `${import.meta.env.VITE_BASE_URL}/users/facebook`;
  }
  

  return (
    <div className="flex items-center gap-8 pt-5 pb-5">
        <div onClick={handleGoogleLogin} className="flex items-center gap-1.5 cursor-pointer bg-[#0f172a] pl-8 pr-8 p-1  border-none shadow-white shadow hover:scale-99" style={{ fontFamily: "Geist" }}>
          <FaGoogle /> Google
        </div>
        <div className="text-gray-500">OR</div>

        <div onClick={handleFbLogin} className="flex items-center gap-1.5 cursor-pointer bg-[#0f172a] pl-8 pr-8 p-1 border-none shadow-white shadow hover:scale-99" style={{ fontFamily: "Geist" }}>
          <CiFacebook /> Facebook
        </div>
      </div>
  )
}

export default SocialLogin