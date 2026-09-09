import { useState } from "react";

import { Link, useNavigate } from "react-router";

import "./Auth.css";
import API_URL from "../../utils/apiUrl";

function Signup() {
  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [pass, setPass] = useState("");

  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    setError("");

    setLoading(true);

    try {
      const response = await fetch(
        `${API_URL}/api/auth/signup`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            name,
            email,
            pass,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Unable to create account");
        return;
      }

      navigate("/login");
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
        <h1>Create account</h1>

        {error && <div className="auth-error">{error}</div>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="name">Your name</label>

          <input
            id="name"
            type="text"
            value={name}
            placeholder="First and last name"
            onChange={(e) => setName(e.target.value)}
            required
          />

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
            placeholder="At least 6 characters"
            minLength="6"
            onChange={(e) => setPass(e.target.value)}
            required
          />

          <button
            className="auth-button"
            type="submit"
            disabled={loading}
          >
            {loading ? "Creating account..." : "Create your Amazon account"}
          </button>
        </form>

        <div className="auth-terms">
          By creating an account, you agree to Amazon's Conditions of Use and
          Privacy Notice.
        </div>

        <div className="auth-footer">
          Already have an account?
          <Link to="/login">Sign in</Link>
        </div>
      </div>
    </div>
  );
}

export default Signup;
