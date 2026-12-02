import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Register from './pages/auth/register';
import Login from './pages/auth/login';
import Bloglisting from './pages/public';
import Header from './components/header';
import Footer from './components/footer';
import NotFound from './pages/public/notfound';
import { useEffect } from 'react';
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
        if (response.data.status === 0) {
          // console.log(response.data.message);
        }
        else {
          localStorage.removeItem('token');
          localStorage.removeItem('username');
        }
      } catch (error) {
        console.log(error);
      }
    };
    verifyToken();


  }, [token])

  return (
    <BrowserRouter>
      <div className="app-shell">
        <Header />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<Bloglisting />} />
            <Route path="/home" element={<Bloglisting />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
