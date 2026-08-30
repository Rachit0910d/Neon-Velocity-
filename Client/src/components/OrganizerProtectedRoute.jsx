import React from "react";
import { useSelector } from "react-redux";
import SniperLoading3DPage from "../pages/SniperLoading3DPage.jsx";
import { Navigate, Outlet } from "react-router-dom";

const OrganizerProtectedRoute = () => {
  const { isAuthenticated, loading } = useSelector(
    (state) => state.organizerAuth,
  );

  if (loading) {
    return <SniperLoading3DPage />;
  }

  return isAuthenticated ? (
    <Outlet />
  ) : (
    <Navigate to="/organizer-login" replace />
  );
};

export default OrganizerProtectedRoute;
