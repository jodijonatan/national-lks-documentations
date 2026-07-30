import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [errorMsg, setErrorMsg] = useState("");
  const [fieldErrors, setFieldErrors] = useState(null);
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
    setFieldErrors(null);
    setLoading(true);

    const result = await register(formData.name, formData.email, formData.password);
    setLoading(false);

    if (result.success) {
      navigate("/login");
    } else {
      setErrorMsg(result.message || "Invalid request data");
      if (result.errors) {
        setFieldErrors(result.errors);
      }
    }
  };

  return (
    <div class="mx-auto max-w-md">
      <div class="text-center mb-8">
        <h1 class="font-display text-4xl text-pitch">Register</h1>
      </div>

      {errorMsg && (
        <div
          id="login-error-banner"
          class="mb-6 rounded-card border border-alert/30 bg-alert/5 px-4 py-3 text-sm text-alert"
          role="alert"
          data-testid="register-error"
        >
          <p class="font-semibold">{errorMsg}</p>
          {fieldErrors && (
            <ul class="list-disc list-inside mt-1.5 space-y-0.5 text-xs">
              {Object.entries(fieldErrors).map(([field, msgs]) =>
                msgs.map((msg, idx) => (
                  <li key={`${field}-${idx}`}>
                    {msg}
                  </li>
                ))
              )}
            </ul>
          )}
        </div>
      )}

      <form
        id="register-form"
        class="bg-white border border-chalkline rounded-card shadow-ticket p-6 sm:p-8 space-y-5"
        onSubmit={handleSubmit}
      >
        <div>
          <label for="name" class="block text-sm font-semibold text-ink mb-1.5">
            Name
          </label>
          <input
            id="name"
            autocomplete="name"
            placeholder="John Doe"
            class="w-full rounded-lg border border-chalkline bg-floodlight px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/35 focus:border-pitch focus:ring-2 focus:ring-pitch/15 outline-none transition-colors"
            data-testid="name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            disabled={loading}
          />
        </div>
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
          id="register-submit"
          data-testid="register-submit"
          disabled={loading}
          class="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-pitch px-4 py-3 text-sm font-semibold text-floodlight hover:bg-pitch-light active:bg-pitch transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? "Registering..." : "Register"}
        </button>
      </form>
      <p class="mt-6 text-center text-sm text-ink/60">
        Already have an account?{" "}
        <Link
          data-testid="nav-to-login"
          class="font-semibold text-pitch hover:text-pitch-light transition-colors"
          to="/login"
        >
          Login
        </Link>
      </p>
    </div>
  );
};

export default Register;
