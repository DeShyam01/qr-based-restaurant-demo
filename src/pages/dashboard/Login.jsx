import { useRef, useState } from "react";
import { api } from "./api.js";
import "./login.css";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const submitting = useRef(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting.current) return;

    if (!username.trim() || !password) {
      setError("Enter your username and password.");
      return;
    }

    submitting.current = true;
    setBusy(true);
    setError("");

    try {
      await api.login({ username: username.trim(), password });
      window.location.replace("/dashboard");
    } catch (err) {
      setError(err.message || "Unable to sign in. Please try again.");
      submitting.current = false;
      setBusy(false);
    }
  }

  return (
    <main className="fp-login">
      <header className="fp-login__header">
        <a className="fp-login__brand" href="/" aria-label="The Foodplex home">
          <span className="fp-login__monogram" aria-hidden="true">TFP</span>
          <span>THE FOODPLEX<small>EDEN PAVILION · BONHOOGHLY</small></span>
        </a>
      </header>

      <div className="fp-login__center">
        <section className="fp-login__panel" aria-labelledby="staff-login-title">
          <h1 id="staff-login-title">Staff <em>sign in</em></h1>
          <p className="fp-login__intro">Sign in to manage restaurant orders.</p>

          <form onSubmit={handleSubmit} aria-busy={busy}>
            <div className="fp-login__field">
              <label htmlFor="staff-username">Username</label>
              <input
                id="staff-username"
                name="username"
                type="text"
                placeholder="Enter username"
                autoComplete="username"
                autoCapitalize="none"
                spellCheck={false}
                maxLength={50}
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                disabled={busy}
                required
              />
            </div>

            <div className="fp-login__field">
              <label htmlFor="staff-password">Password</label>
              <div className="fp-login__password">
                <input
                  id="staff-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  disabled={busy}
                  required
                />
                <button
                  className="fp-login__toggle"
                  type="button"
                  aria-pressed={showPassword}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword((value) => !value)}
                  disabled={busy}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {error && <p className="fp-login__error" role="alert">{error}</p>}

            <button className="fp-login__submit" type="submit" disabled={busy}>
              {busy ? "Signing in…" : "Open dashboard"}
              {!busy && <span aria-hidden="true">→</span>}
            </button>
          </form>
          <a className="fp-login__back" href="/">← Return to restaurant</a>
        </section>
      </div>
    </main>
  );
}

export { Login };
