import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Logo, Button, Field, Input, Alert, ArrowRight } from "@nichegen/ui";
import { marketingUrl } from "@nichegen/product-config";
export default function Authentication() {
  const path = useLocation().pathname;
  const signup = path === "/sign-up";
  const forgot = path === "/forgot-password";
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  return (
    <div className="auth-layout">
      <aside className="auth-story">
        <p className="eyebrow">A little space for your next idea</p>
        <h2>
          Find your spark.
          <br />
          Make it your story.
        </h2>
        <p className="muted">
          Your inspiration, your original content, and a plan that brings it all
          together.
        </p>
        <img
          src="/media/concept-5.svg"
          alt="Original NicheGen daily ritual illustration"
        />
        <small>Original illustration · local frontend demo</small>
      </aside>
      <main className="auth-form">
        <a href={marketingUrl}>
          <Logo />
        </a>
        <p className="eyebrow">Demo entry · no authentication</p>
        <h1>
          {forgot
            ? "A fresh way back in."
            : signup
              ? "Make room for your ideas."
              : "Welcome to your creative space."}
        </h1>
        <p className="muted">
          {forgot
            ? "Preview password recovery. No email will be sent."
            : "Explore a complete fictional workspace. No account is created and no credentials are stored."}
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setBusy(true);
            setTimeout(() => {
              setBusy(false);
              if (forgot)
                setMessage(
                  "Recovery form validated locally. No email was sent. You can enter the demo below.",
                );
              else navigate(signup ? "/onboarding" : "/app");
            }, 450);
          }}
        >
          {signup && (
            <Field label="Your name">
              <Input required autoComplete="name" name="name" />
            </Field>
          )}
          <Field label="Email address">
            <Input
              required
              type="email"
              autoComplete="email"
              name="email"
              placeholder="you@example.com"
            />
          </Field>
          {!forgot && (
            <Field label="Password (validation preview only)">
              <Input
                type="password"
                required
                minLength={8}
                autoComplete={signup ? "new-password" : "current-password"}
                name="password"
                placeholder="At least 8 characters"
              />
            </Field>
          )}
          <Button type="submit" disabled={busy}>
            {busy
              ? "Checking locally…"
              : forgot
                ? "Preview recovery"
                : signup
                  ? "Validate and start demo"
                  : "Validate and enter demo"}
            <ArrowRight size={15} />
          </Button>
        </form>
        {message && <Alert>{message}</Alert>}
        <div className="auth-separator">or explore without a form</div>
        <Button
          variant="secondary"
          onClick={() => {
            setMessage(
              "Google entry is simulated. No OAuth window or account connection occurs.",
            );
          }}
        >
          Preview Google entry
        </Button>
        <Link to="/app" className="btn btn-primary" style={{ marginTop: 12 }}>
          Open customer demo
        </Link>
        <Link to="/admin" className="btn btn-ghost">
          Open admin demo
        </Link>
        <div className="between" style={{ fontSize: 11, marginTop: 25 }}>
          <Link to={signup ? "/sign-in" : "/sign-up"}>
            {signup
              ? "Already exploring? Sign in"
              : "New here? Sign up preview"}
          </Link>
          <Link to="/forgot-password">Forgot password?</Link>
        </div>
        <p className="note" style={{ marginTop: 24 }}>
          Read the <a href={`${marketingUrl}/terms`}>terms draft</a> and{" "}
          <a href={`${marketingUrl}/privacy`}>privacy draft</a>. Demo navigation
          is not a security boundary.
        </p>
      </main>
    </div>
  );
}
