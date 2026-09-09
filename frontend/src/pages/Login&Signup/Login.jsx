import { useState } from "react";

import { Link, useNavigate } from "react-router";

import { useAuth } from "../../context/AuthContext";

import "./Auth.css";
import API_URL from "../../utils/apiUrl";

function Login() {
  const { login } = useAuth();

  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const [pass, setPass] = useState("");

  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    setError("");

    setLoading(true);

    try {
      const response = await fetch(
        `${API_URL}/api/auth/login`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            email,
            pass,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Unable to login");
        return;
      }

      login(data.user, data.token);

      navigate("/");
    } catch (error) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <Link to="/" className="auth-logo">
        <img src={`${API_URL}/images/amazon-logo.png`} alt="Amazon" />
      </Link>

      <div className="auth-container">
        <h1>Sign in</h1>

        {error && <div className="auth-error">{error}</div>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="email">Email</label>

          <input
            id="email"
            type="email"
            value={email}
            placeholder="Enter your email"
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label htmlFor="password">Password</label>

          <input
            id="password"
            type="password"
            value={pass}
            placeholder="Enter your password"
            onChange={(e) => setPass(e.target.value)}
            required
          />

          <button
            className="auth-button"
            type="submit"
            disabled={loading}
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <div className="auth-terms">
          By continuing, you agree to Amazon's Conditions of Use and Privacy
          Notice.
        </div>

        <div className="auth-footer">
          New to Amazon?
          <Link to="/signup">Create your Amazon account</Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
