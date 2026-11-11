import { useState } from "react";
import bg from "../assets/screen1.png";
import { Link, useNavigate } from "react-router-dom";
import SocialLogin from "../components/SocialLogin";
import api from "../api/axios.js";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { setOrganizer } from "../features/auth/organizerAuthSlice.js";
import { useDispatch } from "react-redux";

const OrganizerLogin = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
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

    const organizerData = {
      email: email,
      password: password,
    };

    try {
      setLoading(true);
      const response = await api.post("/organizers/login", organizerData);

      if (response.status === 200) {
        dispatch(setOrganizer(response.data.data));
        navigate("/organizer-home");
      }

      setEmail("");
      setIsTermsAccepted(false);
      setPassword("");
    } catch (err) {
      setError(err.response?.data?.message || "Organizer login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const response = await api.post("/organizers/google", {
        credential: credentialResponse.credential,
      });

      const data = response.data;

      console.log("Google response after google login: ", data);

      if (data.data?.onboardingRequired) {
        navigate("/organizer-google-register", {
          state: {
            googleUser: data.data.googleUser,
            credential: credentialResponse.credential,
          },
        });

        return;
      }

      dispatch(setOrganizer(data.data));
      navigate("/organizer-home");
    } catch (error) {
      console.error(
        "Google organizer login failed:",
        error.response?.data || error.message,
      );

      alert(
        error.response?.data?.message ||
          "Google login failed. Please try again!",
      );
    }
  };

  return (
    <div
      className="bg-no-repeat flex justify-center items-center bg-border-0 bg-cover bg-center min-h-screen p-4"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="flex w-full max-w-5xl mx-auto bg-[#0b1120]/90 backdrop-blur-md rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden border border-white/10">
        <div className="hidden lg:flex w-5/12 relative">
          <div className="absolute inset-0 bg-linear-to-t from-[#0b1120] via-[#0b1120]/60 to-transparent"></div>

          <div className="relative z-10 p-10 flex flex-col justify-between h-full w-full">
            <div>
              <h1
                className="text-4xl font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-indigo-400 mb-2"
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
                className="text-3xl text-white font-bold"
                style={{ fontFamily: "Metrophobic" }}
              >
                Welcome Back
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Access your dashboard to manage tournaments, brackets, and
                elevate the competitive gaming scene.
              </p>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-7/12 p-8 md:p-12 bg-[#111827] flex flex-col justify-center relative">
          <div className="mb-8 flex flex-col items-start w-full">
            <h2
              className="text-3xl font-bold mb-2 text-white"
              style={{ fontFamily: "Metrophobic" }}
            >
              System Access
            </h2>
            <p className="text-gray-400 text-sm">
              Login to your organization account.
            </p>
          </div>

          {error && (
            <div className="mb-4 w-full bg-red-500/20 border border-red-500/40 text-red-300 text-xs px-3 py-2.5 rounded-lg text-center">
              {error}
            </div>
          )}

          <div className="flex justify-center items-start w-full">
            <SocialLogin type="organizer" onSuccess={handleGoogleSuccess} />
          </div>

          <div className="flex items-center my-6">
            <div className="grow h-px bg-white/10"></div>
            <span className="px-4 text-xs text-gray-500 uppercase tracking-widest">
              Or login with email
            </span>
            <div className="grow h-px bg-white/10"></div>
          </div>

          <form
            onSubmit={submitHandler}
            className="flex flex-col gap-5 w-full"
            style={{ fontFamily: "Metrophobic" }}
          >
            <div className="flex flex-col">
              <label
                htmlFor="email"
                className="mb-1 text-xs text-gray-400 uppercase tracking-wider"
              >
                Organization Email
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter organization email"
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
                  className="absolute right-3 top-2/3 -translate-y-1/2 text-gray-400 hover:text-cyan-400 transition-colors cursor-pointer"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-4 mt-2">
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
                <label
                  htmlFor="terms"
                  className="text-sm text-gray-400"
                >
                  I acknowledge the{" "}
                  <Link
                    to="/organizer-terms-conditions"
                    className="text-cyan-400 hover:text-cyan-300 transition-colors underline underline-offset-2 cursor-pointer"
                  >
                    Terms & Conditions
                  </Link>{" "}
                  and operational protocols.
                </label>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 bg-blue-800 hover:bg-blue-700 disabled:opacity-50 text-white rounded-lg font-bold tracking-widest uppercase transition-all active:scale-[0.98] cursor-pointer"
              >
                {loading ? "LOGGING IN..." : "LOGIN"}
              </button>
            </div>
          </form>

          <div
            className="mt-8 text-center text-sm text-gray-400"
            style={{ fontFamily: "Metrophobic" }}
          >
            New Organization?{" "}
            <Link
              to="/organizer-signup"
              className="text-cyan-400 hover:text-cyan-300 font-semibold transition-colors underline underline-offset-2"
            >
              Register Here
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrganizerLogin;
