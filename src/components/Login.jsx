import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import AuthLayout from "./AuthLayout";
import PasswordInput from "./PasswordInput";

function Login({ setAuthToken }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await api.post("/auth/login", formData);

      const { token } = response.data;

      // Store JWT
      localStorage.setItem("jwtToken", token);

      // Update application authentication state
      setAuthToken(token);

      // Redirect after successful login
      navigate("/UserDashboard");
    } catch (err) {
      console.error(
        "Login failed:",
        err.response?.data || err.message
      );

      setError("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Welcome back" subtitle="Log in to manage your projects" error={error}>
      <form className="form" onSubmit={handleSubmit}>
        <label>
          Email address
          <input
            type="email"
            name="email"
            autoComplete="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </label>
        <PasswordInput
          label="Password"
          id="password"
          name="password"
          autoComplete="current-password"
          value={formData.password}
          onChange={handleChange}
        />
        <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
          {loading ? "Logging in…" : "Log in"}
        </button>
      </form>
      <p className="auth-switch">
        Don’t have an account? <Link to="/signup">Create one</Link>
      </p>
    </AuthLayout>
  );
}

export default Login;
