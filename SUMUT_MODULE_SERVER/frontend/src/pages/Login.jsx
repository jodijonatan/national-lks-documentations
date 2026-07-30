import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);

    const result = await login(formData.email, formData.password);
    setLoading(false);

    if (result.success) {
      navigate("/");
    } else {
      setErrorMsg(result.message || "Email or password incorrect");
    }
  };

  return (
    <div class="mx-auto max-w-md">
      <div class="text-center mb-8">
        <h1 class="font-display text-4xl text-pitch">Log in to FWC26</h1>
      </div>

      {errorMsg && (
        <div
          id="login-error-banner"
          class="mb-6 rounded-card border border-alert/30 bg-alert/5 px-4 py-3 text-sm text-alert"
          role="alert"
          data-testid="login-error"
        >
          {errorMsg}
        </div>
      )}

      <form
        id="login-form"
        class="bg-white border border-chalkline rounded-card shadow-ticket p-6 sm:p-8 space-y-5"
        onSubmit={handleSubmit}
      >
        <div>
          <label for="email" class="block text-sm font-semibold text-ink mb-1.5">
            Email address
          </label>
          <input
            id="email"
            autocomplete="email"
            placeholder="you@example.com"
            class="w-full rounded-lg border border-chalkline bg-floodlight px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/35 focus:border-pitch focus:ring-2 focus:ring-pitch/15 outline-none transition-colors"
            data-testid="email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            disabled={loading}
          />
        </div>
        <div>
          <div class="flex items-center justify-between mb-1.5">
            <label for="password" class="block text-sm font-semibold text-ink">
              Password
            </label>
          </div>
          <input
            id="password"
            autocomplete="current-password"
            placeholder="Enter your password"
            class="w-full rounded-lg border border-chalkline bg-floodlight px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/35 focus:border-pitch focus:ring-2 focus:ring-pitch/15 outline-none transition-colors"
            data-testid="password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            disabled={loading}
          />
        </div>
        <button
          type="submit"
          id="login-submit"
          data-testid="login-submit"
          disabled={loading}
          class="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-pitch px-4 py-3 text-sm font-semibold text-floodlight hover:bg-pitch-light active:bg-pitch transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? "Logging in..." : "Log in"}
        </button>
      </form>
      <p class="mt-6 text-center text-sm text-ink/60">
        New to FWC26?{" "}
        <Link
          data-testid="nav-to-register"
          class="font-semibold text-pitch hover:text-pitch-light transition-colors"
          to="/register"
        >
          Create an account
        </Link>
      </p>
    </div>
  );
};

export default Login;
