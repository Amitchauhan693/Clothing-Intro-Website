import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";
import "./ResetPassword.css";

function ResetPassword() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [ready, setReady] = useState(false);
  const [checking, setChecking] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "PASSWORD_RECOVERY" || event === "INITIAL_SESSION") {
        setReady(Boolean(session));
        setChecking(false);
      }

      if (event === "SIGNED_OUT") {
        setReady(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleReset = async (e) => {
    e.preventDefault();

    if (!ready || loading) return;

    if (password.length < 8) {
      setMessage("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const { error } = await supabase.auth.updateUser({
        password: password,
      });

      if (error) throw error;

      await supabase.auth.signOut();

      alert("Password updated successfully. Please sign in again.");

      navigate("/", { replace: true });

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="reset-password-page">
      <div className="reset-password-card">

        <p className="reset-brand">RARE LUXE</p>

        <h1>Reset Password</h1>

        {checking ? (
          <p>Checking reset link...</p>
        ) : !ready ? (
          <p>
            Your reset link is invalid or expired.
            Please request a new link.
          </p>
        ) : (
          <>
            <p>Create a new password for your account.</p>

            <form onSubmit={handleReset}>

              <label>New Password</label>

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter new password"
                autoComplete="new-password"
                minLength={8}
                required
              />

              <label>Confirm Password</label>

              <input
                type="password"
                value={confirmPassword}
                onChange={(e) =>
                  setConfirmPassword(e.target.value)
                }
                placeholder="Confirm new password"
                autoComplete="new-password"
                minLength={8}
                required
              />

              <button type="submit" disabled={loading}>
                {loading ? "Updating..." : "Reset Password"}
              </button>

            </form>
          </>
        )}

        {message && (
          <p className="reset-message" role="status">
            {message}
          </p>
        )}

      </div>
    </section>
  );
}

export default ResetPassword;