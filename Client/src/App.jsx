import { useEffect } from "react";
import UserRegistration from "./pages/UserRegistration.jsx";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login.jsx";
import LandingPage from "./pages/LandingPage.jsx";
import UserHome from "./pages/UserHome.jsx";
import OrganizerHome from "./pages/OrganizerHome.jsx";
import OrganizerRegister from "./pages/OrganizerRegister.jsx";
import Tournaments from "./pages/Tournaments.jsx";
import LeaderBoards from "./pages/LeaderBoards.jsx";
import OrganizerLogin from "./pages/OrganizerLogin.jsx";
import CreateTeam from "./pages/CreateTeam.jsx";
import UserProfile from "./pages/UserProfile.jsx";
import { useDispatch } from "react-redux";
import {
  setUser,
  logout,
  authCheckedFinished,
} from "./features/auth/authSlice.js";
import ForgotPassword from "./pages/ForgotPassword.jsx";
import ResetPassword from "./pages/ResetPassword.jsx";
import SocialSuccess from "./pages/SocialSuccess.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import api from "./api/axios.js";
import TournamentDetail from "./pages/TournamentDetail.jsx";
import OrganizerDashboard from "./pages/OrganizerDashboard.jsx";
import OrganizerMatches from "./pages/OrganizerMatches.jsx";
import OrganizerRevenue from "./pages/OrganizerRevenue.jsx";
import OrganizerTournaments from "./pages/OrganizerTournaments.jsx";
import PlayersStats from "./pages/PlayersStats.jsx";
import OrganizerProfile from "./pages/OrganizerProfile.jsx";
import OrganizerSettings from "./pages/OrganizerSettings.jsx";
import OrganizerGoogleRegister from "./pages/OrganizerGoogleRegister.jsx";
import OrganizerAuthLoader from "./components/OrganizerAuthLoader.jsx";
import OrganizerProtectedRoute from "./components/OrganizerProtectedRoute.jsx";
import OrganizerCreateTournaments from "./pages/OrganizerCreateTournaments.jsx";
import MyRegistrations from "./pages/MyRegistrations.jsx";

const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        await api.post("/users/refresh-token");

        const response = await api.get("/users/profile");

        dispatch(setUser(response.data.data));
      } catch (error) {
        dispatch(logout());
      } finally {
        dispatch(authCheckedFinished());
      }
    };

    checkAuth();
  }, []);

  return (
    <>
      <OrganizerAuthLoader />
      <Routes>
        <Route path="/" element={<LandingPage />} />

        <Route path="/signup" element={<UserRegistration />} />
        <Route path="/login" element={<Login />} />
        <Route path="/social-success" element={<SocialSuccess />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/user-home" element={<UserHome />} />
          <Route path="/user-profile" element={<UserProfile />} />
        </Route>

        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />

        <Route path="/tournaments" element={<Tournaments />} />
        <Route
          path="/create-tournament"
          element={<OrganizerCreateTournaments />}
        />
        <Route
          path="/organizer-tournaments/new"
          element={<OrganizerCreateTournaments />}
        />
        <Route path="/tournaments/:id" element={<TournamentDetail />} />
        <Route path="/leaderboards" element={<LeaderBoards />} />

        <Route path="/organizer-signup" element={<OrganizerRegister />} />
        <Route path="/organizer-login" element={<OrganizerLogin />} />
        <Route
          path="/organizer-google-register"
          element={<OrganizerGoogleRegister />}
        />

        <Route element={<OrganizerProtectedRoute />}>
          <Route path="/organizer-home" element={<OrganizerHome />} />
          <Route path="/organizer-profile" element={<OrganizerProfile />} />
          <Route path="/organizer-dashboard" element={<OrganizerDashboard />} />
          <Route path="/organizer-matches" element={<OrganizerMatches />} />
          <Route path="/organizer-revenue" element={<OrganizerRevenue />} />
          <Route
            path="/organizer-tournaments"
            element={<OrganizerTournaments />}
          />
          <Route path="/organizer-players" element={<PlayersStats />} />
          <Route path="/organizer-settings" element={<OrganizerSettings />} />
          <Route path="/create-team" element={<CreateTeam />} />
        </Route>

        <Route path="/my-registrations" element={<MyRegistrations />} />
      </Routes>
    </>
  );
};

export default App;
