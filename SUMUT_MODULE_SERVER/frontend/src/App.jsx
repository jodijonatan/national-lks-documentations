import React from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

// Pages
import FixtureList from "./pages/FixtureList";
import FixtureDetail from "./pages/FixtureDetail";
import BookTicket from "./pages/BookTicket";
import BookingDetail from "./pages/BookingDetail";
import MyBookings from "./pages/MyBookings";
import Login from "./pages/Login";
import Register from "./pages/Register";

import "./App.css";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-floodlight text-ink antialiased">
          <Navbar />
          <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<FixtureList />} />
              <Route path="/fixture/:fixtureId" element={<FixtureDetail />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Protected Routes */}
              <Route
                path="/fixture/:fixtureId/book"
                element={
                  <ProtectedRoute>
                    <BookTicket />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/my-bookings"
                element={
                  <ProtectedRoute>
                    <MyBookings />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/my-bookings/:bookingId"
                element={
                  <ProtectedRoute>
                    <BookingDetail />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
