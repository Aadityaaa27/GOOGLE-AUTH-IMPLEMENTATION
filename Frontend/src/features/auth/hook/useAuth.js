import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  googleLoginApi,
  loginApi,
  registerApi,
} from '../service/auth.api';

function getStoredUser() {
  const storedUser = localStorage.getItem('user');
  if (!storedUser) {
    return null;
  }

  try {
    const user = JSON.parse(storedUser);
    if (user && typeof user.email === 'string') {
      return user;
    }
  } catch (error) {
    if (!(error instanceof SyntaxError)) {
      throw error;
    }
  }

  localStorage.removeItem('user');
  return null;
}

export const useAuth = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(getStoredUser);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const authenticate = async (request) => {
    setLoading(true);
    setError('');

    try {
      const result = await request();
      if (!result.token || !result.user) {
        throw new Error('The backend response is missing the user session');
      }
      localStorage.setItem('token', result.token);
      localStorage.setItem('user', JSON.stringify(result.user));
      setUser(result.user);
      navigate('/dashboard');
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : 'Authentication failed'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = (credentialResponse) => {
    if (!credentialResponse?.credential) {
      setError('Google sign-in did not return a credential');
      return;
    }
    return authenticate(() => googleLoginApi(credentialResponse.credential));
  };

  const handleGoogleError = () => setError('Google sign-in failed');
  const handleLogin = (formData) => authenticate(() => loginApi(formData));
  const handleRegister = (formData) => authenticate(() => registerApi(formData));

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/login');
  };

  return {
    user,
    loading,
    error,
    setError,
    handleGoogleLogin,
    handleGoogleError,
    handleLogin,
    handleRegister,
    logout,
  };
};
