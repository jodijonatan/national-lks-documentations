import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router";
import api from "../utils/api";
import { useAuth } from "../context/AuthContext";
import { formatDateDisplay } from "../utils/date";
import { formatCurrency } from "../utils/currency";
import { formatNumber } from "../utils/number";

const FixtureDetail = () => {
  const { fixtureId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [fixture, setFixture] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const fetchFixtureDetails = async () => {
      try {
        const response = await api.get(`/fixtures/${fixtureId}`);
        setFixture(response.data.data.fixture);
      } catch (err) {
        setErrorMsg(err.response?.data?.message || "Failed to load fixture details");
      } finally {
        setLoading(false);
      }
    };
    fetchFixtureDetails();
  }, [fixtureId]);

  const handleBookTickets = (e) => {
    e.preventDefault();
    if (!user) {
      navigate("/login");
    } else {
      navigate(`/fixture/${fixtureId}/book`);
    }
  };

  if (loading) {
    return (
      <div class="flex items-center justify-center min-h-[300px]">
        <div class="text-pitch font-semibold text-lg animate-pulse">Loading fixture details...</div>
      </div>
    );
  }

  if (errorMsg || !fixture) {
    return (
      <div class="mx-auto max-w-md my-8">
        <div class="rounded-card border border-alert/30 bg-alert/5 px-4 py-3 text-sm text-alert text-center">
          {errorMsg || "Fixture not found"}
        </div>
        <div class="mt-4 text-center">
          <Link to="/" class="text-pitch hover:underline font-semibold">← Back to Fixtures</Link>
        </div>
      </div>
    );
  }

  return (
    <div id="detail-content">
      <section class="rounded-card bg-pitch text-floodlight px-6 sm:px-10 py-8 sm:py-10 shadow-ticket">
        <p
          class="font-mono uppercase tracking-[0.2em] text-amber text-center mb-6"
          data-testid="fixture-stage"
        >
          {fixture.stage}
        </p>
        <div class="flex items-center justify-center gap-6 sm:gap-12">
          <div class="text-center flex-1">
            <div
              data-testid="home-team-flag"
              class="mx-auto mb-3 h-16 w-16 rounded-full bg-floodlight/10 flex items-center justify-center font-display text-4xl"
            >
              {fixture.home_team.flag}
            </div>
            <p class="font-display text-2xl sm:text-3xl" data-testid="home-team-name">
              {fixture.home_team.name}
            </p>
          </div>
          <p class="font-display text-3xl sm:text-4xl text-amber">VS</p>
          <div class="text-center flex-1">
            <div
              data-testid="away-team-flag"
              class="mx-auto mb-3 h-16 w-16 rounded-full bg-floodlight/10 flex items-center justify-center font-display text-4xl"
            >
              {fixture.away_team.flag}
            </div>
            <p class="font-display text-2xl sm:text-3xl" data-testid="away-team-name">
              {fixture.away_team.name}
            </p>
          </div>
        </div>
        <div class="mt-8 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-8 text-sm text-floodlight/80">
          <p class="flex items-center gap-2">
            <span data-testid="stadium-name">{fixture.stadium.name}</span>
          </p>
          <p class="flex items-center gap-2">
            <span data-testid="match-datetime">
              {formatDateDisplay(fixture.match_datetime)}
            </span>
          </p>
        </div>
      </section>

      <section class="mt-10">
        <h2 class="font-display text-3xl text-pitch mb-1">Choose your section</h2>
        <p class="text-sm text-ink/60 mb-6">
          Prices are per ticket. Remaining seats update live as fans book.
        </p>

        <div id="ticket-sections-list" class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {fixture.fixture_tickets.map((ticket) => {
            const isSoldOut = ticket.remaining_quota <= 0;
            return (
              <div
                key={ticket.id}
                class={`ticket-section-card rounded-card border border-chalkline bg-white p-5 flex items-center justify-between gap-4 ${
                  isSoldOut ? "opacity-50" : ""
                }`}
                data-section-id={ticket.stadium_section.name}
                data-testid="fixture-ticket-item"
              >
                <div>
                  <p class="font-display text-xl text-ink" data-testid="section-name">
                    {ticket.stadium_section.name}
                  </p>
                  {isSoldOut ? (
                    <p data-testid="quota-left" class="text-xs text-alert mt-0.5 font-semibold">
                      Sold out
                    </p>
                  ) : (
                    <p data-testid="quota-left" class="text-xs text-ink/50 mt-0.5">
                      <span data-field="section-quota">
                        {formatNumber(ticket.remaining_quota)}
                      </span>{" "}
                      seats left
                    </p>
                  )}
                </div>
                <div class="text-right">
                  <p class="font-mono text-lg font-semibold text-pitch" data-testid="ticket-price">
                    {formatCurrency(ticket.price, { currency: ticket.currency })}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div class="mt-8 flex justify-end">
          <a
            id="book-now-btn"
            class="inline-flex items-center justify-center gap-2 rounded-lg bg-amber px-6 py-3 text-sm font-semibold text-ink hover:bg-amber-dark transition-colors cursor-pointer"
            onClick={handleBookTickets}
          >
            Book tickets
          </a>
        </div>
      </section>
    </div>
  );
};

export default FixtureDetail;
