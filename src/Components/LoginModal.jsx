import React, { useState, useEffect } from "react";
import { useGoogleLogin } from "@react-oauth/google";
import "./LoginModal.css";

const LoginModal = ({ onClose }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");

  // Initialize Apple Sign-In SDK
  useEffect(() => {
    if (window.AppleID) {
      window.AppleID.auth.init({
        clientId: "com.yourapp.serviceid", // Replace with Apple Services ID
        scope: "name email",
        redirectURI: "https://yourdomain.com/auth/apple/callback", // Must be HTTPS domain
        state: "origin:web",
        nonce: "random_nonce_string",
        usePopup: true,
      });
    }
  }, []);

  // 1. Google Sign-In Handler
  const handleGoogleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        // Fetch user info from Google (or send tokenResponse.access_token to your backend)
        const res = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
          headers: { Authorization: `Bearer ${tokenResponse.access_token}` },
        });
        const user = await res.json();
        console.log("Google User:", user);
        setStatusMsg(`Signed in with Google as ${user.email}`);
      } catch (err) {
        console.error(err);
        setStatusMsg("Failed to fetch Google user info.");
      }
    },
    onError: (error) => {
      console.error("Google Login Error:", error);
      setStatusMsg("Google Sign-In failed.");
    },
  });

  // 2. Apple Sign-In Handler
  const handleAppleLogin = async () => {
    try {
      if (!window.AppleID) {
        alert("Apple SDK not loaded yet.");
        return;
      }
      const response = await window.AppleID.auth.signIn();
      console.log("Apple Auth Data:", response);
      // Send response.authorization.id_token & code to your backend
      setStatusMsg("Signed in with Apple successfully!");
    } catch (error) {
      console.error("Apple Sign-In Error:", error);
      setStatusMsg("Apple Sign-In cancelled or failed.");
    }
  };

  // 3. Standard Email/Password Submit
  const handleFormSubmit = (e) => {
    e.preventDefault();
    console.log("Email Login:", { email, password });
    setStatusMsg(`Signing in with ${email}...`);
  };

  return (
    <div className="login-page">
      <div className="login-modal">
        <div className="modal-header">
          <h1>MY ACCOUNT</h1>
          <button className="close-btn" onClick={onClose} aria-label="Close">
            &times;
          </button>
        </div>

        <h2 className="subtitle">I already have an account</h2>

        {/* Sign in with Google Button */}
        <button
          type="button"
          className="social-btn"
          onClick={() => handleGoogleLogin()}
        >
          <svg width="18" height="18" viewBox="0 0 24 24">
            <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.8C6.2 7.2 8.9 5 12 5z" />
            <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6l3.7 2.9c2.2-2 3.7-5 3.7-8.7z" />
            <path fill="#FBBC05" d="M5.3 14.8c-.2-.8-.4-1.6-.4-2.5s.2-1.7.4-2.5L1.6 7C.6 9 0 11.2 0 13.5s.6 4.5 1.6 6.5l3.7-2.9z" />
            <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.1 0-5.8-2.1-6.7-5l-3.7 2.9C3.5 21.4 7.4 24 12 24z" />
          </svg>
          Sign in with Google
        </button>

        {/* Sign in with Apple Button */}
        <button
          type="button"
          className="social-btn"
          onClick={handleAppleLogin}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="#ffffff">
            <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
          </svg>
          Sign in with Apple
        </button>

        <div className="divider">OR</div>
        <div className="required-note">Required Fields*</div>

        <form onSubmit={handleFormSubmit}>
          <div className="form-group">
            <label htmlFor="login-email">Login*</label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="login-password">Password*</label>
            <div className="input-wrapper">
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </button>
            </div>
          </div>

          <a href="#forgot" className="gold-link">
            Forgot your password?
          </a>

          <p className="one-time-text">
            Or use a one-time login link to Sign In:{" "}
            <a href="#magic-link" className="gold-link">
              Email me the link
            </a>
          </p>

          <button type="submit" className="submit-btn">
            Sign In
          </button>
        </form>

        {statusMsg && <p className="status-msg">{statusMsg}</p>}
      </div>
    </div>
  );
};

export default LoginModal;