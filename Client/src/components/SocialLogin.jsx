import { GoogleLogin } from "@react-oauth/google";
import { CiFacebook } from "react-icons/ci";
import { FaGoogle } from "react-icons/fa";

const SocialLogin = ({ type = "user", onSuccess }) => {
  const handleGoogleLogin = () => {
    window.location.href = `${import.meta.env.VITE_BASE_URL}/users/google`;
  };

  const handleFbLogin = () => {
    window.location.href = `${import.meta.env.VITE_BASE_URL}/users/facebook`;
  };

  return (
    <div className="flex items-center gap-8 pt-5 pb-5">
      {type === "organizer" ? (
        <div className="flex items-center">
          <GoogleLogin
            onSuccess={onSuccess}
            onError={() => {
              console.error("Google login failed");
            }}
          />
        </div>
      ) : (
        <div
          onClick={handleGoogleLogin}
          className="flex items-center gap-1.5 cursor-pointer bg-[#0f172a] pl-8 pr-8 p-1 border-none shadow-white shadow hover:scale-99"
          style={{ fontFamily: "Geist" }}
        >
          <FaGoogle />
          Google
        </div>
      )}
      

      {type === "user" && (
        <>
          <div className="text-gray-500">OR</div>

          <div
            onClick={handleFbLogin}
            className="flex items-center gap-1.5 cursor-pointer bg-[#0f172a] pl-8 pr-8 p-1 border-none shadow-white shadow hover:scale-99"
            style={{ fontFamily: "Geist" }}
          >
            <CiFacebook />
            Facebook
          </div>
        </>
      )}
    </div>
  );
};

export default SocialLogin;
