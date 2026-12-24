import './App.css';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Register from './pages/auth/register';
import Login from './pages/auth/login';
import Bloglisting from './pages/public';
import Header from './components/header';
import Footer from './components/footer';
import NotFound from './pages/public/notfound';
import { useEffect, useState } from 'react';
import Dashboard from './pages/admin/dashboard';
import api from './api';
import Forgotpassword from './pages/auth/forgotpassword';

function App() {

  useEffect(() => {
    const verifyToken = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        return;
      }

      try {
        await api.post(process.env.REACT_APP_verifytoken, { token }, {
          headers: { Authorization: `Bearer ${token}` },
        });
      } catch (error) {
        if (error.response?.status === 401) {
          localStorage.removeItem('token');
          localStorage.removeItem('username');
          window.dispatchEvent(new Event('auth-change'));
          return;
        }

        console.error('Token verification failed:', error.response?.data || error.message);
      }
    };
    verifyToken();

  }, []);

  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

function RequireAuth({ children }) {
  const location = useLocation();
  const [hasToken, setHasToken] = useState(
    () => Boolean(localStorage.getItem('token'))
  );

  useEffect(() => {
    const syncAuthentication = () => {
      setHasToken(Boolean(localStorage.getItem('token')));
    };

    window.addEventListener('auth-change', syncAuthentication);
    window.addEventListener('storage', syncAuthentication);
    return () => {
      window.removeEventListener('auth-change', syncAuthentication);
      window.removeEventListener('storage', syncAuthentication);
    };
  }, []);

  return hasToken
    ? children
    : <Navigate to="/login" replace state={{ from: location }} />;
}

function AppShell() {
  const isDashboardRoute = useLocation().pathname.startsWith('/dashboard');

  return (
    <div className={`app-shell${isDashboardRoute ? ' dashboard-shell' : ''}`}>
      <Header />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Bloglisting />} />
          <Route path="/home" element={<Bloglisting />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path='/forgot-password' element={< Forgotpassword />} />
          <Route
            path="/dashboard/*"
            element={
              <RequireAuth>
                <Dashboard />
              </RequireAuth>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!isDashboardRoute && <Footer />}
    </div>
  );
}

export default App;
