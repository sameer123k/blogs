import React, { useEffect, useState } from 'react';
import '../../css/style.css';
import api from '../../api';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Login() {

    const navigate = useNavigate();
    const location = useLocation();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [formData, setData] = useState({
        email: '',
        password: ''
    })

    const inputHandle = (e) => {
        const { name, value } = e.target;
        setData((formData) => ({
            ...formData,
            [name]: value,
        }));
    }

    const loginData = async (e) => {

        try {
            e.preventDefault();
            setIsSubmitting(true);

            const response = await api.post(process.env.REACT_APP_loginuser, formData);

            if (response.data.sts === 1) {
                alert(response.data.message);
            }
            else if (response.data.sts === 2) {
                alert(response.data.message);
            }
            else if (response.data.sts === 3) {
                localStorage.setItem('token', response.data.token);
                localStorage.setItem('username', response.data.username);
                localStorage.setItem('useremail', response.data.userEmail);
                window.dispatchEvent(new Event('auth-change'));
                alert(response.data.message);
                navigate(location.state?.from?.pathname || '/dashboard', { replace: true });
            }
        } catch (error) {
            if (error.response) {
                console.error('API Error:', error.response.data);
                alert(
                    error.response.data.message ||
                    'Login request failed.'
                );
            } else if (error.request) {
                console.error('No response from server:', error.message);
                alert('Server is not responding. Please try again.');
            } else {
                console.error('Request Error:', error.message);
                alert(error.message);
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            alert('Already Login Please Logout');
            navigate('/home');
        }
    }, [navigate])

    return (
        <form className="register-form" onSubmit={loginData}>

            <h3>Login Now</h3>

            <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" name="email"
                    placeholder="Enter your email" onChange={inputHandle} required />
            </div>

            <div className="form-group">
                <label htmlFor="password">Password</label>
                <input type="password" id="password" name="password"
                    placeholder="Enter your password" onChange={inputHandle} required />
            </div>

            <button type="submit" className="register-btn" disabled={isSubmitting}>
                {isSubmitting ? 'Logging in...' : 'Login'}
            </button>

            <div className="login-link">
                Don't have an account? <Link to="/register">Register</Link>
            </div>

            <div className="login-link">
                <Link to="/forgot-password">Forgot Password?</Link>
            </div>

        </form>
    )
}
