
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Loader2, Trophy, Calendar, Users } from "lucide-react";

import {
  fetchMyRegistrations,
  cancelRegistration,
} from "../features/registrationSlice.js";

const MyRegistrations = () => {
  const dispatch = useDispatch();

  const {
    registrations,
    loading,
    actionLoading,
    error,
  } = useSelector((state) => state.registration);

  useEffect(() => {
    dispatch(fetchMyRegistrations());
  }, [dispatch]);

  const handleCancel = async (tournamentId) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this registration?"
    );

    if (!confirmed) return;

    try {
      await dispatch(cancelRegistration(tournamentId)).unwrap();
    } catch (error) {
      alert(
        typeof error === "string"
          ? error
          : "Unable to cancel registration."
      );
    }
  };

  const activeRegistrations = registrations.filter(
    (registration) =>
      registration.status === "Registered" &&
      registration.tournament
  );

  const cancelledRegistrations = registrations.filter(
    (registration) =>
      registration.status === "Cancelled" &&
      registration.tournament
  );

  const formatDate = (date) => {
    if (!date) return "Not announced";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-white">
        <Loader2 className="size-8 animate-spin text-purple-400" />
        <span className="ml-3">Loading your registrations...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-white px-4 py-12 sm:px-8">

      <div className="max-w-7xl mx-auto">

        {/* Page Heading */}
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold">
            My Registered Tournaments
          </h1>

          <p className="text-white/50 mt-2">
            Manage your tournament registrations.
          </p>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-500/10 text-red-400">
            {error}
          </div>
        )}

        {/* Active Registrations */}
        <section className="mb-12">

          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-semibold">
              Active Registrations
            </h2>

            <span className="text-sm text-white/50">
              {activeRegistrations.length} tournaments
            </span>
          </div>

          {activeRegistrations.length === 0 ? (
            <div className="rounded-xl border border-white/10 p-10 text-center">
              <Trophy className="size-12 mx-auto text-white/20 mb-4" />

              <h3 className="text-lg font-semibold">
                No active registrations
              </h3>

              <p className="text-sm text-white/40 mt-2 mb-5">
                You haven't registered for any tournaments yet.
              </p>

              <Link
                to="/tournaments"
                className="inline-block px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 font-semibold"
              >
                Explore Tournaments
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

              {activeRegistrations.map((registration) => {
                const tournament = registration.tournament;

                return (
                  <div
                    key={registration._id}
                    className="rounded-xl overflow-hidden border border-white/10 bg-white/[0.03]"
                  >

                    <img
                      src={
                        tournament.thumbnail ||
                        tournament.banner
                      }
                      alt={tournament.title}
                      className="w-full h-48 object-cover"
                    />

                    <div className="p-5">

                      <div className="flex justify-between items-center mb-3">
                        <span className="text-xs px-3 py-1 rounded-full bg-green-500/10 text-green-400">
                          REGISTERED
                        </span>

                        <span className="text-xs text-white/40">
                          {tournament.status}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold mb-2">
                        {tournament.title}
                      </h3>

                      <p className="text-sm text-white/50 mb-4">
                        {tournament.game}
                      </p>

                      <div className="space-y-3 text-sm text-white/60">

                        <div className="flex items-center gap-2">
                          <Calendar className="size-4 text-purple-400" />
                          Start: {formatDate(tournament.startDate)}
                        </div>

                        <div className="flex items-center gap-2">
                          <Users className="size-4 text-cyan-400" />
                          {tournament.currentParticipants}/
                          {tournament.maxParticipants} participants
                        </div>

                      </div>

                      <div className="flex gap-3 mt-6">

                        <Link
                          to={`/tournaments/${tournament._id}`}
                          className="flex-1 text-center py-2.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-sm font-semibold"
                        >
                          View Details
                        </Link>

                        <button
                          onClick={() =>
                            handleCancel(tournament._id)
                          }
                          disabled={actionLoading}
                          className="px-4 py-2.5 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 text-sm disabled:opacity-50"
                        >
                          Cancel
                        </button>

                      </div>

                    </div>
                  </div>
                );
              })}

            </div>
          )}

        </section>

        {/* Cancelled Registrations */}
        {cancelledRegistrations.length > 0 && (
          <section>

            <h2 className="text-xl font-semibold mb-5">
              Cancelled Registrations
            </h2>

            <div className="space-y-3">

              {cancelledRegistrations.map((registration) => {
                const tournament = registration.tournament;

                return (
                  <div
                    key={registration._id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-white/10 p-5 bg-white/[0.02]"
                  >
                    <div>
                      <h3 className="font-semibold">
                        {tournament.title}
                      </h3>

                      <p className="text-sm text-white/40 mt-1">
                        {tournament.game} · {formatDate(tournament.startDate)}
                      </p>
                    </div>

                    <span className="text-xs px-3 py-2 rounded-full bg-red-500/10 text-red-400 w-fit">
                      CANCELLED
                    </span>
                  </div>
                );
              })}

            </div>

          </section>
        )}

      </div>
    </div>
  );
};

export default MyRegistrations;
