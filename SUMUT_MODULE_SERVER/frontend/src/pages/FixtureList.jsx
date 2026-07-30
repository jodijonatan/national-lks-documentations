import React, { useState, useEffect } from "react";
import { Link } from "react-router";
import api from "../utils/api";
import { formatDateDisplay } from "../utils/date";

const FixtureList = () => {
  const [fixtures, setFixtures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const fetchFixtures = async () => {
      try {
        const response = await api.get("/fixtures");
        setFixtures(response.data.data.fixtures || []);
      } catch (err) {
        setErrorMsg(err.response?.data?.message || "Failed to load fixtures");
      } finally {
        setLoading(false);
      }
    };
    fetchFixtures();
  }, []);

  if (loading) {
    return (
      <div class="flex items-center justify-center min-h-[300px]">
        <div class="text-pitch font-semibold text-lg animate-pulse">Loading fixtures...</div>
      </div>
    );
  }

  if (errorMsg) {
    return (
      <div class="mx-auto max-w-md my-8">
        <div class="rounded-card border border-alert/30 bg-alert/5 px-4 py-3 text-sm text-alert text-center">
          {errorMsg}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-8">
        <div>
          <h1 class="font-display text-4xl sm:text-5xl text-pitch">Fixtures</h1>
        </div>
      </div>

      {fixtures.length === 0 ? (
        <div class="text-center text-ink/50 py-10 font-semibold">
          No matches scheduled yet.
        </div>
      ) : (
        <div
          id="fixtures-grid"
          class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {fixtures.map((fixture) => (
            <article
              key={fixture.id}
              data-testid="fixture-card"
              class="fixture-card group rounded-card border border-chalkline bg-white shadow-ticket overflow-hidden flex flex-col"
            >
              <div class="p-5">
                <div class="flex items-center justify-between mb-4">
                  <span
                    class="font-mono text-[11px] uppercase tracking-wider text-pitch/70 bg-pitch-50 px-2 py-1 rounded"
                    data-testid="fixture-stage"
                  >
                    {fixture.stage}
                  </span>
                </div>
                <div class="flex items-center justify-between gap-3">
                  <div class="flex-1 text-center">
                    <p class="font-display text-xl text-ink" data-testid="home-team">
                      {fixture.home_team.flag} {fixture.home_team.code}
                    </p>
                  </div>
                  <span class="font-display text-lg text-amber-dark px-1">VS</span>
                  <div class="flex-1 text-center">
                    <p class="font-display text-xl text-ink" data-testid="away-team">
                      {fixture.away_team.code} {fixture.away_team.flag}
                    </p>
                  </div>
                </div>
              </div>
              <div class="ticket-perforation mx-5"></div>
              <div class="p-5 flex-1 flex flex-col gap-2 text-sm text-ink/70">
                <p class="flex items-center gap-2">
                  <span data-testid="stadium-name">
                    {fixture.stadium.name}
                  </span>
                </p>
                <p class="flex items-center gap-2">
                  <span data-testid="match-datetime">
                    {formatDateDisplay(fixture.match_datetime)}
                  </span>
                </p>
              </div>
              <div class="px-5 pb-5">
                <Link
                  data-testid="view-details"
                  class="block w-full text-center rounded-lg bg-pitch px-4 py-2.5 text-sm font-semibold text-floodlight hover:bg-pitch-light transition-colors"
                  to={`/fixture/${fixture.id}`}
                >
                  View details
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

export default FixtureList;
