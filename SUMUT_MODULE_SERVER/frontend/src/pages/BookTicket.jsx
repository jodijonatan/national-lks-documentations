import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router";
import api from "../utils/api";
import { formatDateDisplay } from "../utils/date";
import { formatCurrency } from "../utils/currency";
import { formatNumber } from "../utils/number";

const BookTicket = () => {
  const { fixtureId } = useParams();
  const navigate = useNavigate();

  const [fixture, setFixture] = useState(null);
  const [selectedTicketId, setSelectedTicketId] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const fetchFixtureDetails = async () => {
      try {
        const response = await api.get(`/fixtures/${fixtureId}`);
        const data = response.data.data.fixture;
        setFixture(data);
        
        // Find first available ticket or default to first ticket
        if (data.fixture_tickets && data.fixture_tickets.length > 0) {
          const firstAvailable = data.fixture_tickets.find(t => t.remaining_quota > 0);
          if (firstAvailable) {
            setSelectedTicketId(firstAvailable.id);
          } else {
            setSelectedTicketId(data.fixture_tickets[0].id);
          }
        }
      } catch (err) {
        setErrorMsg(err.response?.data?.message || "Failed to load fixture details");
      } finally {
        setLoading(false);
      }
    };
    fetchFixtureDetails();
  }, [fixtureId]);

  // Handle selected ticket
  const selectedTicket = fixture?.fixture_tickets?.find(
    (t) => String(t.id) === String(selectedTicketId)
  );

  const handleTicketChange = (e) => {
    setSelectedTicketId(e.target.value);
    setQuantity(1); // Reset quantity when section changes
  };

  const handleDecrease = () => {
    if (quantity > 1) {
      setQuantity((q) => q - 1);
    }
  };

  const handleIncrease = () => {
    if (selectedTicket && quantity < selectedTicket.remaining_quota) {
      setQuantity((q) => q + 1);
    }
  };

  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value, 10);
    if (isNaN(value) || value < 1) {
      setQuantity(1);
    } else if (selectedTicket && value > selectedTicket.remaining_quota) {
      setQuantity(selectedTicket.remaining_quota);
    } else {
      setQuantity(value);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedTicketId) return;
    setErrorMsg("");
    setSubmitting(true);

    try {
      const response = await api.post("/bookings", {
        fixture_ticket_id: parseInt(selectedTicketId, 10),
        quantity: quantity,
      });

      const bookingId = response.data.data.booking.id;
      navigate(`/my-bookings/${bookingId}`);
    } catch (err) {
      setErrorMsg(err.response?.data?.message || "Booking failed");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div class="flex items-center justify-center min-h-[300px]">
        <div class="text-pitch font-semibold text-lg animate-pulse">Loading booking form...</div>
      </div>
    );
  }

  if (errorMsg && !fixture) {
    return (
      <div class="mx-auto max-w-md my-8">
        <div class="rounded-card border border-alert/30 bg-alert/5 px-4 py-3 text-sm text-alert text-center">
          {errorMsg}
        </div>
        <div class="mt-4 text-center">
          <Link to="/" class="text-pitch hover:underline font-semibold">← Back to Fixtures</Link>
        </div>
      </div>
    );
  }

  // Pre-calculate subtotal, service fee, and total
  const price = selectedTicket ? selectedTicket.price : 0;
  const currency = selectedTicket ? selectedTicket.currency : "USD";
  const subtotal = price * quantity;
  const serviceFee = subtotal * 0.05;
  const total = subtotal + serviceFee;

  return (
    <section id="booking-form-panel" data-state="selecting" class="space-y-6">
      <div>
        <h1 class="font-display text-4xl text-pitch">Select your ticket</h1>
      </div>

      <div class="rounded-card border border-chalkline bg-white p-4 flex items-center justify-between gap-4 text-sm">
        <div>
          <p class="font-display text-lg text-ink" data-testid="team">
            {fixture.home_team.flag} {fixture.home_team.name} vs {fixture.away_team.name} {fixture.away_team.flag}
          </p>
          <p class="text-ink/60" data-testid="fixture-meta">
            {fixture.stadium.name} · {formatDateDisplay(fixture.match_datetime)}
          </p>
        </div>
      </div>

      {errorMsg && (
        <div class="rounded-card border border-alert/30 bg-alert/5 px-4 py-3 text-sm text-alert">
          {errorMsg}
        </div>
      )}

      <form
        id="booking-form"
        class="rounded-card border border-chalkline bg-white shadow-ticket p-6 sm:p-8 space-y-6"
        onSubmit={handleSubmit}
      >
        <div>
          <label for="section" class="block text-sm font-semibold text-ink mb-1.5">
            Ticket section
          </label>
          <select
            id="section"
            data-testid="select-ticket"
            name="section"
            value={selectedTicketId}
            onChange={handleTicketChange}
            class="w-full rounded-lg border border-chalkline bg-floodlight px-3.5 py-2.5 text-sm text-ink focus:border-pitch focus:ring-2 focus:ring-pitch/15 outline-none transition-colors"
            required
            disabled={submitting}
          >
            {fixture.fixture_tickets.map((t) => (
              <option
                key={t.id}
                value={t.id}
                disabled={t.remaining_quota <= 0}
              >
                {t.stadium_section.name} — {formatCurrency(t.price, { currency: t.currency })} ({formatNumber(t.remaining_quota)} left)
              </option>
            ))}
          </select>
        </div>

        <div>
          <label for="quantity" class="block text-sm font-semibold text-ink mb-1.5">
            Number of tickets
          </label>
          <div class="flex items-center gap-3">
            <button
              type="button"
              id="qty-decrease"
              aria-label="Decrease quantity"
              onClick={handleDecrease}
              disabled={quantity <= 1 || submitting}
              class="h-10 w-10 rounded-lg border border-chalkline text-lg font-semibold text-pitch hover:bg-chalkline/40 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              data-testid="qty-decrease"
            >
              −
            </button>
            <input
              id="quantity"
              min="1"
              max={selectedTicket ? selectedTicket.remaining_quota : 1}
              value={quantity}
              onChange={handleQuantityChange}
              class="w-20 text-center rounded-lg border border-chalkline bg-floodlight px-3 py-2.5 text-sm font-mono focus:border-pitch focus:ring-2 focus:ring-pitch/15 outline-none transition-colors"
              data-testid="quantity"
              type="number"
              name="quantity"
              required
              disabled={submitting}
            />
            <button
              type="button"
              id="qty-increase"
              aria-label="Increase quantity"
              onClick={handleIncrease}
              disabled={(selectedTicket && quantity >= selectedTicket.remaining_quota) || submitting}
              class="h-10 w-10 rounded-lg border border-chalkline text-lg font-semibold text-pitch hover:bg-chalkline/40 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              data-testid="qty-increase"
            >
              +
            </button>
          </div>
        </div>

        <div class="ticket-perforation pt-8 pb-2 space-y-3">
          <div class="flex items-center justify-between">
            <p class="text-sm font-semibold text-ink/70">Subtotal</p>
            <p class="font-mono font-bold text-pitch" id="subtotal" data-testid="subtotal">
              {formatCurrency(subtotal, { currency })}
            </p>
          </div>
          <div class="flex items-center justify-between">
            <p class="text-sm font-semibold text-ink/70">Service Fee (5%)</p>
            <p class="font-mono font-bold text-pitch" id="service-fee" data-testid="service-fee">
              {formatCurrency(serviceFee, { currency })}
            </p>
          </div>
          <div class="flex items-center justify-between pt-3 mt-3 border-t">
            <p class="text-xl font-semibold text-ink/70">Total</p>
            <p class="font-mono text-2xl font-bold text-pitch" id="total" data-testid="total">
              {formatCurrency(total, { currency })}
            </p>
          </div>
        </div>

        <button
          type="submit"
          id="booking-submit"
          data-testid="booking-submit"
          disabled={submitting || (selectedTicket && selectedTicket.remaining_quota <= 0)}
          class="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-pitch px-4 py-3 text-sm font-semibold text-floodlight hover:bg-pitch-light transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <span>{submitting ? "Confirming booking..." : "Confirm booking"}</span>
        </button>
      </form>
    </section>
  );
};

export default BookTicket;
