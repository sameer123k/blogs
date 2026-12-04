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

function App() {

  const token = localStorage.getItem('token');

  useEffect(() => {
    if (!token) {
      return;
    }

    const verifyToken = async () => {
      try {

        const response = await api.post('/verifytoken', { token });
        // console.log(response);
        if (response?.data?.status === 0) {
          // console.log(response.data.message);
        }
        else {
          localStorage.removeItem('token');
          localStorage.removeItem('username');
          window.dispatchEvent(new Event('auth-change'));
        }
      } catch (error) {
        console.log(error);
      }
    };
    verifyToken();


  }, [token])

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
