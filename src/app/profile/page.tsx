"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Compass,
  LoaderCircle,
  LogOut,
  MapPin,
  Sparkles,
} from "lucide-react";
import {
  clearStoredAuth,
  readStoredAuth,
  saveStoredAuth,
  type AuthUser,
  type StoredAuth,
} from "@/lib/auth";

type AuthMode = "login" | "register";

const apiBaseUrl = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"
).replace(/\/$/, "");

export default function ProfilePage() {
  const [auth, setAuth] = useState<StoredAuth | null>(null);
  const [mode, setMode] = useState<AuthMode>("login");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    setAuth(readStoredAuth());
    setLoading(false);
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setNotice("");
    setSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const payload =
      mode === "login"
        ? {
            email: String(formData.get("email") ?? ""),
            password: String(formData.get("password") ?? ""),
          }
        : {
            name: String(formData.get("name") ?? ""),
            email: String(formData.get("email") ?? ""),
            password: String(formData.get("password") ?? ""),
            phone: String(formData.get("phone") ?? ""),
          };

    try {
      const response = await fetch(
        mode === "login"
          ? `${apiBaseUrl}/login/user`
          : `${apiBaseUrl}/create/user`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
      );
      const result: unknown = await response.json();

      if (!response.ok) {
        const message =
          typeof result === "object" &&
          result !== null &&
          "message" in result &&
          typeof result.message === "string"
            ? result.message
            : `Request failed (${response.status}). Please try again.`;
        throw new Error(message);
      }

      if (
        typeof result !== "object" ||
        result === null ||
        !("user" in result) ||
        typeof result.user !== "object" ||
        result.user === null ||
        !("name" in result.user) ||
        typeof result.user.name !== "string" ||
        !("email" in result.user) ||
        typeof result.user.email !== "string"
      ) {
        if (mode === "register") {
          const message =
            typeof result === "object" &&
            result !== null &&
            "message" in result &&
            typeof result.message === "string"
              ? result.message
              : "Registration successful. Please log in.";
          setMode("login");
          setNotice(`${message} Please log in to continue.`);
          return;
        }
        throw new Error(
          "The server response did not include valid account details.",
        );
      }

      const user: AuthUser = {
        id:
          "id" in result.user &&
          (typeof result.user.id === "string" ||
            typeof result.user.id === "number")
            ? String(result.user.id)
            : undefined,
        name: result.user.name,
        email: result.user.email,
        phone:
          "phone" in result.user && typeof result.user.phone === "string"
            ? result.user.phone
            : undefined,
      };
      const token =
        "token" in result && typeof result.token === "string"
          ? result.token
          : "";

      if (!token) {
        if (mode === "register") {
          setMode("login");
          setNotice("Registration successful. Please log in to continue.");
          return;
        }
        throw new Error(
          "The server response did not include an authentication token.",
        );
      }

      const nextAuth = { token, user };
      saveStoredAuth(nextAuth);
      setAuth(nextAuth);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  function handleLogout() {
    clearStoredAuth();
    setAuth(null);
    setNotice("You have been logged out.");
  }

  if (loading) {
    return (
      <div className="profile-page">
        <div className="container profile-container profile-loading">
          <LoaderCircle size={22} /> Loading your profile…
        </div>
      </div>
    );
  }

  if (!auth) {
    return (
      <div className="profile-page">
        <div className="container profile-container">
          <span className="eyebrow">YOUR WAYFARER SPACE</span>
          <div className="profile-heading">
            <div className="profile-avatar">
              <Compass size={25} />
            </div>
            <div>
              <h1>{mode === "login" ? "Welcome back." : "Join Wayfarer."}</h1>
              <p>Sign in to see your account and travel details.</p>
            </div>
          </div>
          <section className="profile-auth-panel">
            <div
              className="auth-tabs"
              role="tablist"
              aria-label="Account options"
            >
              <button
                type="button"
                className={mode === "login" ? "active" : ""}
                onClick={() => {
                  setMode("login");
                  setError("");
                  setNotice("");
                }}
              >
                Log in
              </button>
              <button
                type="button"
                className={mode === "register" ? "active" : ""}
                onClick={() => {
                  setMode("register");
                  setError("");
                  setNotice("");
                }}
              >
                Register
              </button>
            </div>
            {notice && (
              <p className="auth-notice" role="status">
                {notice}
              </p>
            )}
            {error && (
              <p className="auth-error" role="alert">
                {error}
              </p>
            )}
            <form className="profile-auth-form" onSubmit={handleSubmit}>
              {mode === "register" && (
                <>
                  <label htmlFor="name">Name</label>
                  <input
                    id="name"
                    name="name"
                    autoComplete="name"
                    placeholder="Your name"
                    required
                  />
                </>
              )}
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
              />
              <label htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete={
                  mode === "login" ? "current-password" : "new-password"
                }
                placeholder="Enter your password"
                required
              />
              {mode === "register" && (
                <>
                  <label htmlFor="phone">Phone</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="01700000000"
                    required
                  />
                </>
              )}
              <button
                className="button button-dark profile-auth-submit"
                type="submit"
                disabled={submitting}
              >
                {submitting
                  ? "Please wait…"
                  : mode === "login"
                    ? "Log in"
                    : "Create account"}
                {submitting ? (
                  <LoaderCircle size={16} className="auth-spinner" />
                ) : (
                  <ArrowUpRight size={16} />
                )}
              </button>
            </form>
          </section>
          <div className="profile-cta">
            <h2>Ready to make a plan?</h2>
            <p>Find a thoughtful trip that feels like you.</p>
            <Link className="button button-dark" href="/search">
              Explore journeys <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="container profile-container">
        <span className="eyebrow">YOUR WAYFARER SPACE</span>
        <div className="profile-heading">
          <div className="profile-avatar">
            {auth.user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h1>Hi, {auth.user.name}.</h1>
            <p>Your next story is out there.</p>
          </div>
        </div>
        {notice && (
          <p className="auth-notice" role="status">
            {notice}
          </p>
        )}
        <section
          className="profile-account-panel"
          aria-label="Account information"
        >
          <div>
            <span className="eyebrow">YOUR ACCOUNT</span>
            <h2>Account details</h2>
            <p>
              <strong>Name</strong>
              <span>{auth.user.name}</span>
            </p>
            <p>
              <strong>Email</strong>
              <span>{auth.user.email}</span>
            </p>
            {auth.user.phone && (
              <p>
                <strong>Phone</strong>
                <span>{auth.user.phone}</span>
              </p>
            )}
          </div>
          <button
            className="profile-logout"
            type="button"
            onClick={handleLogout}
          >
            <LogOut size={15} /> Log out
          </button>
        </section>
        <div className="profile-panels">
          <section className="profile-panel">
            <span className="eyebrow">
              <Compass size={14} /> YOUR TRAVEL STYLE
            </span>
            <h2>Curious by nature.</h2>
            <p>
              You love slow mornings, fresh air, and finding the local place
              everyone recommends.
            </p>
            <div className="profile-tags">
              <span>Nature</span>
              <span>Local food</span>
              <span>Easy-going</span>
            </div>
          </section>
          <section className="profile-panel profile-suggestion">
            <span className="eyebrow">
              <Sparkles size={14} /> PICKED FOR YOU
            </span>
            <h2>A little closer to the clouds.</h2>
            <p>
              <MapPin size={14} /> Sajek Valley · 3 days
            </p>
            <Link className="text-link" href="/destinations/sajek-valley">
              Take a look <ArrowUpRight size={15} />
            </Link>
          </section>
        </div>
        <div className="profile-cta">
          <h2>Ready to make a plan?</h2>
          <p>Find a thoughtful trip that feels like you.</p>
          <Link className="button button-dark" href="/search">
            Explore journeys <ArrowUpRight size={16} />
          </Link>
        </div>
        <p className="profile-confirmation">
          <CheckCircle2 size={14} /> You’re signed in to your Wayfarer account.
        </p>
      </div>
    </div>
  );
}
