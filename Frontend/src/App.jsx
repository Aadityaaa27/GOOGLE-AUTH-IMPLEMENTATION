import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './features/auth/hook/useAuth';
import Login from './features/auth/pages/Login';
import Register from './features/auth/pages/Register';

function Dashboard() {
  const { user, logout } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <h1>Welcome, {user.name}</h1>
        <p className="auth-subtitle">{user.email}</p>
        {user.picture && <img className="profile-picture" src={user.picture} alt="" />}
        <button className="primary-button" onClick={logout} type="button">
          Log out
        </button>
      </section>
    </main>
  );
}

export default function App() {
  const routes = (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );

  return <BrowserRouter>{routes}</BrowserRouter>;
}
