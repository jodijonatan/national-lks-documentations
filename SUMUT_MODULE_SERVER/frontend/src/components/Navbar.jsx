import React from "react";
import { Link, useNavigate, useLocation } from "react-router";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async (e) => {
    e.preventDefault();
    await logout();
    navigate("/login");
  };

  const isFixturesActive = location.pathname === "/";

  return (
    <header class="border-b border-chalkline bg-floodlight/95 backdrop-blur sticky top-0 z-30">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div class="flex items-center gap-6">
          <Link
            class="font-display text-2xl tracking-wide text-pitch active"
            to="/"
          >
            FWC26
          </Link>
          <nav class="hidden sm:flex items-center gap-6 font-medium text-ink/70">
            <Link
              class={isFixturesActive ? "text-pitch active" : "hover:text-pitch transition-colors"}
              to="/"
            >
              Fixtures
            </Link>
          </nav>
        </div>
        <div class="flex items-center gap-6">
          {user ? (
            <>
              <Link
                class={location.pathname === "/my-bookings" ? "text-pitch active font-semibold" : "hover:text-pitch transition-colors"}
                to="/my-bookings"
              >
                My Bookings
              </Link>
              <span class="text-ink font-medium">{user.name}</span>
              <a
                href="#logout"
                onClick={handleLogout}
                class="hover:text-pitch transition-colors"
              >
                Logout
              </a>
            </>
          ) : (
            <>
              <Link
                to="/login"
                class={location.pathname === "/login" ? "text-pitch active font-semibold" : "hover:text-pitch transition-colors"}
              >
                Login
              </Link>
              <Link
                to="/register"
                class={location.pathname === "/register" ? "text-pitch active font-semibold" : "hover:text-pitch transition-colors"}
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
