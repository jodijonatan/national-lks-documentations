import React, { useState, useEffect, useCallback } from "react";
import { useParams, Link } from "react-router";
import api from "../utils/api";
import { formatDateDisplay } from "../utils/date";
import { formatCurrency } from "../utils/currency";
import { formatNumber } from "../utils/number";
import { useCountdown } from "../utils/useCountdown";

const BookingDetail = () => {
  const { bookingId } = useParams();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  
  // Payment simulator state
  const [paymentMethod, setPaymentMethod] = useState("QR");
  const [simulatingPayment, setSimulatingPayment] = useState(false);
  const [paymentError, setPaymentError] = useState("");

  const fetchBookingDetails = useCallback(async () => {
    try {
      const response = await api.get(`/bookings/${bookingId}`);
      setBooking(response.data.data.booking);
    } catch (err) {
      setErrorMsg(err.response?.data?.message || "Failed to load booking details");
    } finally {
      setLoading(false);
    }
  }, [bookingId]);

  useEffect(() => {
    fetchBookingDetails();
  }, [fetchBookingDetails]);

  // Use countdown if status is pending
  const { minute, second, isExpired } = useCountdown(
    booking?.payment_status === "PENDING" ? booking?.payment_expired_at : null,
    {
      onTimeout: () => {
        // Refresh details when timer expires to update status to EXPIRED
        fetchBookingDetails();
      },
    }
  );

  const handleSimulatePayment = async (e) => {
    e.preventDefault();
    if (!booking) return;
    setPaymentError("");
    setSimulatingPayment(true);

    // Format payment_paid_at as YYYY-MM-DD HH:MM:SS
    const now = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    const formattedPaidAt = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;

    try {
      await api.post("/webhook/payment/paid", {
        booking_reference: booking.booking_reference,
        payment_method: paymentMethod,
        payment_paid_at: formattedPaidAt,
      });
      // Re-fetch booking details to update payment status in UI
      await fetchBookingDetails();
    } catch (err) {
      setPaymentError(err.response?.data?.message || "Payment simulation failed");
    } finally {
      setSimulatingPayment(false);
    }
  };

  if (loading) {
    return (
      <div class="flex items-center justify-center min-h-[300px]">
        <div class="text-pitch font-semibold text-lg animate-pulse">Loading booking details...</div>
      </div>
    );
  }

  if (errorMsg || !booking) {
    return (
      <div class="mx-auto max-w-md my-8">
        <div class="rounded-card border border-alert/30 bg-alert/5 px-4 py-3 text-sm text-alert text-center">
          {errorMsg || "Booking not found"}
        </div>
        <div class="mt-4 text-center">
          <Link to="/my-bookings" class="text-pitch hover:underline font-semibold">← Back to My Bookings</Link>
        </div>
      </div>
    );
  }

  const { fixture_ticket } = booking;
  const { fixture } = fixture_ticket;

  // Set status badge styling
  let statusBadgeClass = "";
  if (booking.payment_status === "PENDING") {
    statusBadgeClass = "bg-amber/15 text-amber-dark";
  } else if (booking.payment_status === "PAID") {
    statusBadgeClass = "bg-success/15 text-success";
  } else {
    statusBadgeClass = "bg-alert/15 text-alert";
  }

  return (
    <section id="booking-confirmation-panel" class="space-y-6">
      <div>
        <Link
          data-testid="back"
          class="hover:underline text-pitch font-semibold"
          to="/my-bookings"
        >
          &larr; My bookings
        </Link>
      </div>

      {/* Countdown Timer for Pending Bookings */}
      {booking.payment_status === "PENDING" && (
        <div class="rounded-card border border-amber/30 bg-amber/5 px-5 py-4 text-sm text-amber-dark flex items-center justify-between">
          <div class="flex items-center gap-2">
            <span class="relative flex h-2.5 w-2.5">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-dark"></span>
            </span>
            <span class="font-semibold">Complete payment before reservation expires:</span>
          </div>
          <span class="font-mono font-bold text-lg tracking-wider">
            {minute}:{second}
          </span>
        </div>
      )}

      {/* Booking Details Card */}
      <div class="rounded-card border border-chalkline bg-white shadow-ticket overflow-hidden">
        <div class="p-6 sm:p-8">
          <div class="flex items-start justify-between gap-4 mb-6">
            <div>
              <p class="font-display text-2xl text-ink" data-testid="fixture-name">
                {fixture.home_team.flag} {fixture.home_team.name} vs {fixture.away_team.name} {fixture.away_team.flag}
              </p>
              <p class="text-sm text-ink/60 mt-0.5" data-testid="fixture-meta">
                {fixture.stadium.name} · {formatDateDisplay(fixture.match_datetime)}
              </p>
            </div>
            <div class="flex flex-col items-end gap-1.5 shrink-0">
              <span
                class={`inline-flex items-center rounded-full text-xs font-semibold px-2.5 py-1 ${statusBadgeClass}`}
                data-testid="payment-status"
              >
                {booking.payment_status}
              </span>
            </div>
          </div>
          <dl class="grid grid-cols-2 gap-y-3 text-sm">
            <dt class="text-ink/50">Booking reference</dt>
            <dd class="text-right font-mono font-semibold" data-testid="booking-reference">
              {booking.booking_reference}
            </dd>
            <dt class="text-ink/50">Section</dt>
            <dd class="text-right" data-testid="section-name">
              {fixture_ticket.stadium_section.name}
            </dd>
            <dt class="text-ink/50">Quantity</dt>
            <dd class="text-right" data-testid="quantity">
              {booking.quantity} {booking.quantity === 1 ? "ticket" : "tickets"}
            </dd>
            <dt class="text-ink/50">Booked on</dt>
            <dd class="text-right" data-testid="booking-date">
              {formatDateDisplay(booking.created_at)}
            </dd>
            {booking.payment_status === "PAID" && (
              <>
                <dt class="text-ink/50">Payment Method</dt>
                <dd class="text-right font-semibold">{booking.payment_method}</dd>
                <dt class="text-ink/50">Paid At</dt>
                <dd class="text-right">{formatDateDisplay(booking.payment_paid_at)}</dd>
              </>
            )}
          </dl>
        </div>
        <div class="ticket-perforation mx-6 sm:mx-8"></div>
        <div class="p-6 sm:p-8 pt-5">
          <div class="flex items-center justify-between mb-3">
            <p class="text-sm font-semibold text-ink/70">Subtotal</p>
            <p class="font-mono font-bold text-pitch" data-testid="subtotal-amount">
              {formatCurrency(booking.subtotal_amount, { currency: fixture_ticket.currency })}
            </p>
          </div>
          <div class="flex items-center justify-between">
            <p class="text-sm font-semibold text-ink/70">Service Fee (5%)</p>
            <p class="font-mono font-bold text-pitch" data-testid="service-fee">
              {formatCurrency(booking.service_fee, { currency: fixture_ticket.currency })}
            </p>
          </div>
          <div class="flex items-center justify-between mb-5 mt-4 pt-4 border-t">
            <p class="text-xl font-semibold text-ink/70">Total</p>
            <p class="font-mono text-2xl font-bold text-pitch" data-testid="total-amount">
              {formatCurrency(booking.total_amount, { currency: fixture_ticket.currency })}
            </p>
          </div>
          <div class="barcode rounded mt-8" aria-hidden="true"></div>
        </div>
      </div>

      {/* Payment Simulator Panel (shown only if status is PENDING) */}
      {booking.payment_status === "PENDING" && (
        <div class="rounded-card border border-chalkline bg-white p-6 shadow-ticket space-y-4">
          <h3 class="font-display text-2xl text-pitch">Payment Simulator</h3>
          <p class="text-sm text-ink/70">
            Select a simulated payment method and trigger the payment webhook to complete this transaction.
          </p>
          {paymentError && (
            <div class="rounded border border-alert/30 bg-alert/5 px-3 py-2 text-xs text-alert">
              {paymentError}
            </div>
          )}
          <form onSubmit={handleSimulatePayment} class="flex flex-col sm:flex-row gap-4 items-end">
            <div class="flex-1 w-full">
              <label for="payment-method" class="block text-xs font-semibold text-ink/70 mb-1">
                Payment Method
              </label>
              <select
                id="payment-method"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                disabled={simulatingPayment}
                class="w-full rounded-lg border border-chalkline bg-floodlight px-3 py-2 text-sm focus:border-pitch focus:ring-2 focus:ring-pitch/15 outline-none transition-colors"
              >
                <option value="QR">QRIS</option>
                <option value="BANK_TRANSFER">Bank Transfer</option>
                <option value="CREDIT_CARD">Credit Card</option>
              </select>
            </div>
            <button
              type="submit"
              disabled={simulatingPayment}
              class="w-full sm:w-auto inline-flex items-center justify-center rounded-lg bg-amber px-6 py-2 text-sm font-semibold text-ink hover:bg-amber-dark transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {simulatingPayment ? "Processing..." : "Simulate Payment"}
            </button>
          </form>
        </div>
      )}
    </section>
  );
};

export default BookingDetail;
