import React, { useState, useEffect } from "react";
import { Link } from "react-router";
import api from "../utils/api";
import { formatDateDisplay } from "../utils/date";
import { formatCurrency } from "../utils/currency";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await api.get("/bookings");
        setBookings(response.data.data.bookings || []);
      } catch (err) {
        setErrorMsg(err.response?.data?.message || "Failed to load bookings");
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  if (loading) {
    return (
      <div class="flex items-center justify-center min-h-[300px]">
        <div class="text-pitch font-semibold text-lg animate-pulse">Loading bookings...</div>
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
      <div class="mb-8">
        <h1 class="font-display text-4xl text-pitch">My bookings</h1>
      </div>

      {bookings.length === 0 ? (
        <div class="text-center text-ink/50 py-10 font-semibold bg-white border border-chalkline rounded-card shadow-ticket">
          You don't have any bookings yet.
          <div class="mt-4">
            <Link to="/" class="inline-block rounded-lg bg-pitch px-4 py-2 text-sm font-semibold text-floodlight hover:bg-pitch-light transition-colors">
              Find Matches
            </Link>
          </div>
        </div>
      ) : (
        <div id="bookings-list" class="space-y-4">
          {bookings.map((booking) => {
            const { fixture_ticket } = booking;
            const { fixture } = fixture_ticket;

            let statusBadgeClass = "";
            if (booking.payment_status === "PENDING") {
              statusBadgeClass = "bg-amber/10 text-amber-dark";
            } else if (booking.payment_status === "PAID") {
              statusBadgeClass = "bg-success/10 text-success";
            } else {
              statusBadgeClass = "bg-alert/10 text-alert";
            }

            return (
              <Link
                key={booking.id}
                to={`/my-bookings/${booking.id}`}
                data-testid="booking-item"
                class="block"
              >
                <article class="booking-card rounded-card border border-chalkline bg-white shadow-ticket overflow-hidden transition-all hover:border-pitch/30">
                  <div class="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div>
                      <p class="font-mono text-xs text-ink/50 mb-1" data-testid="booking-reference">
                        {booking.booking_reference}
                      </p>
                      <p class="font-display text-xl text-ink" data-testid="fixture-name">
                        {fixture.home_team.flag} {fixture.home_team.name} vs {fixture.away_team.name} {fixture.away_team.flag}
                      </p>
                      <p class="text-sm text-ink/60 mt-0.5" data-testid="fixture-meta">
                        {fixture.stadium.name} · {formatDateDisplay(fixture.match_datetime)}
                      </p>
                    </div>
                    <div class="flex sm:flex-col items-start sm:items-end gap-2 shrink-0">
                      <span
                        class={`inline-flex items-center rounded-full text-xs font-semibold px-2.5 py-1 ${statusBadgeClass}`}
                        data-testid="booking-status"
                      >
                        {booking.payment_status}
                      </span>
                    </div>
                  </div>
                  <div class="ticket-perforation mx-5 sm:mx-6"></div>
                  <div class="p-5 sm:p-6 pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-sm">
                    <dl class="flex flex-wrap gap-x-8 gap-y-1 text-ink/70">
                      <div class="flex gap-1.5">
                        <dt class="text-ink/45">Section</dt>
                        <dd data-testid="section-name">
                          {fixture_ticket.stadium_section.name} &times; {booking.quantity}
                        </dd>
                      </div>
                      <div class="flex gap-1.5">
                        <dt class="text-ink/45">Booked on</dt>
                        <dd data-testid="booking-date">
                          {formatDateDisplay(booking.created_at)}
                        </dd>
                      </div>
                    </dl>
                    <p class="font-mono text-lg font-bold text-pitch" data-testid="total-amount">
                      {formatCurrency(booking.total_amount, { currency: fixture_ticket.currency })}
                    </p>
                  </div>
                </article>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyBookings;
