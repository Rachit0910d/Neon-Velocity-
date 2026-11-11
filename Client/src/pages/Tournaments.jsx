
import { useState, useEffect, useMemo } from "react";

import Header from "../components/Header.jsx";
import { Search, Loader2, AlertCircle, RefreshCw } from "lucide-react";

import { getPublicTournaments } from "../api/tournamentApi";
import { TournamentCard } from "../components/TournamentCard.jsx";

import Footer from "../components/Footer.jsx";

const Tournaments = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const [tournaments, setTournaments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch public tournaments
  const fetchTournaments = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getPublicTournaments();

      setTournaments(response?.data || []);

    } catch (err) {
      console.error("Failed to fetch tournaments:", err);

      setError(
        err.response?.data?.message ||
        "Failed to load tournaments. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let isMounted = true;

    getPublicTournaments()
      .then((response) => {
        if (isMounted) setTournaments(response?.data || []);
      })
      .catch((err) => {
        if (isMounted) {
          console.error("Failed to fetch tournaments:", err);
          setError(
            err.response?.data?.message ||
              "Failed to load tournaments. Please try again.",
          );
        }
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Search tournaments
  const filteredTournaments = useMemo(() => {
    const term = searchTerm.toLowerCase().trim();

    if (!term) return tournaments;

    return tournaments.filter((tournament) => {
      return (
        tournament.title?.toLowerCase().includes(term) ||
        tournament.game?.toLowerCase().includes(term) ||
        tournament.region?.toLowerCase().includes(term) ||
        tournament.organizerName?.toLowerCase().includes(term)
      );
    });
  }, [searchTerm, tournaments]);

  return (
    <div className="antialiased min-h-screen flex flex-col font-body-md text-body-md relative overflow-x-hidden bg-background">

      <Header />

      <main className="grow pt-24 pb-16 z-10 relative">

        <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 relative">

          {/* Page Heading */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">
              Explore Tournaments
            </h1>

            <p className="text-sm text-white/50">
              Discover and compete in tournaments created by organizers.
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative flex items-center mb-8">

            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-white/40 pointer-events-none" />

            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search tournaments by name, game, region, or organizer..."
              className="w-full pl-10 pr-4 py-3 rounded-xl text-sm text-white placeholder-white/30 outline-none transition-all"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "rgba(6,182,212,0.6)";
                e.target.style.boxShadow =
                  "0 0 0 3px rgba(6,182,212,0.15)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor =
                  "rgba(255,255,255,0.1)";
                e.target.style.boxShadow = "none";
              }}
            />

          </div>

          {/* Tournament Grid */}
          <div className="rounded-2xl overflow-hidden relative p-6 md:p-8 border border-outline-variant/30 min-h-[400px]">

            {/* Loading State */}
            {loading && (
              <div className="flex flex-col items-center justify-center py-20 text-center">

                <Loader2 className="w-10 h-10 text-cyan-400 animate-spin mb-4" />

                <p className="text-white/80 font-semibold">
                  Loading tournaments...
                </p>

                <p className="text-sm text-white/40 mt-1">
                  Fetching tournaments from our servers.
                </p>

              </div>
            )}

            {/* Error State */}
            {!loading && error && (
              <div className="flex flex-col items-center justify-center py-20 text-center">

                <AlertCircle className="w-10 h-10 text-red-400 mb-4" />

                <p className="text-xl font-semibold text-white/80 mb-2">
                  Something went wrong
                </p>

                <p className="text-sm text-red-400 mb-5">
                  {error}
                </p>

                <button
                  onClick={fetchTournaments}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 transition-colors text-sm font-semibold"
                >
                  <RefreshCw className="w-4 h-4" />
                  Try Again
                </button>

              </div>
            )}

            {/* Tournament Cards */}
            {!loading && !error && filteredTournaments.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                {filteredTournaments.map((tournament) => (
                  <TournamentCard
                    key={tournament._id}
                    tournament={tournament}
                  />
                ))}

              </div>
            )}

            {/* Empty State */}
            {!loading && !error && filteredTournaments.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20 text-center">

                <Search className="w-10 h-10 text-white/20 mb-4" />

                <p className="text-xl font-semibold text-white/80 mb-2">
                  No Tournaments Found
                </p>

                <p className="text-sm text-white/40">
                  {searchTerm
                    ? "Try searching for a different tournament or game."
                    : "There are currently no public tournaments available."}
                </p>

              </div>
            )}

          </div>

          {/* Tournament Count */}
          {!loading && !error && tournaments.length > 0 && (
            <p className="text-xs text-white/40 mt-4 text-right">
              Showing {filteredTournaments.length} of {tournaments.length} tournaments
            </p>
          )}

        </div>

      </main>

      <Footer />

    </div>
  );
};

export default Tournaments;
