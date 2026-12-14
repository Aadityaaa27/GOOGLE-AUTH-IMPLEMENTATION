import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hook/useAuth';
import GoogleSignInButton from '../components/GoogleSignInButton';

export default function Login() {
  const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
  const [formData, setFormData] = useState({ email: '', password: '' });
  const { handleLogin, handleGoogleLogin, handleGoogleError, loading, error } =
    useAuth();

  const handleChange = (event) => {
    setFormData((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    await handleLogin(formData);
  };

  return (
    <main className="auth-page">
      <section className="auth-card">
        <h1>Welcome back</h1>
        <p className="auth-subtitle">Log in to continue to your account</p>

        <form onSubmit={handleSubmit} className="auth-form">
          <label>
            Email
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
            />
          </label>
          <label>
            Password
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
            />
          </label>

          {error && <p className="auth-error" role="alert">{error}</p>}

          <button className="primary-button" type="submit" disabled={loading}>
            {loading ? 'Logging in…' : 'Log in'}
          </button>
        </form>

        {googleClientId ? (
          <GoogleSignInButton
            onSuccess={handleGoogleLogin}
            onError={handleGoogleError}
          />
        ) : (
          <p className="auth-notice">Google sign-in is not configured.</p>
        )}

        <p className="auth-switch">
          Don&apos;t have an account? <Link to="/register">Sign up</Link>
        </p>
      </section>
    </main>
  );
}
