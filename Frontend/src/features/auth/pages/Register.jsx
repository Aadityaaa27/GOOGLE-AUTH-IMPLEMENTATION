import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hook/useAuth';
import GoogleSignInButton from '../components/GoogleSignInButton';

export default function Register() {
  const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const {
    handleRegister,
    handleGoogleLogin,
    handleGoogleError,
    loading,
    error,
  } = useAuth();

  const handleChange = (event) => {
    setFormData((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    await handleRegister(formData);
  };

  return (
    <main className="auth-page">
      <section className="auth-card">
        <h1>Create an account</h1>
        <p className="auth-subtitle">Sign up to get started</p>

        <form onSubmit={handleSubmit} className="auth-form">
          <label>
            Full name
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              required
            />
          </label>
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
              placeholder="At least 8 characters"
              minLength={8}
              required
            />
          </label>

          {error && <p className="auth-error" role="alert">{error}</p>}

          <button className="primary-button" type="submit" disabled={loading}>
            {loading ? 'Creating account…' : 'Sign up'}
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
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </section>
    </main>
  );
}
