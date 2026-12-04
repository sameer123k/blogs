import React, { useEffect, useState } from 'react';
import '../../css/style.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';

export default function Register() {

    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [formData, setData] = useState({
        name: '',
        email: '',
        phone: '',
        password: ''
    })

    const inputHandle = (e) => {
        const { name, value } = e.target;
        setData((formData) => ({
            ...formData,
            [name]: value,
        }));
    }

    const submitData = async (e) => {
        e.preventDefault();
        const registerUrl = process.env.REACT_APP_adduser;
        if (!registerUrl) {
            alert('Registration API URL is not configured.');
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await axios.post("https://backend-git-main-sameer123ks-projects.vercel.app/api/adduser", formData);
            alert(response.data.message);
            navigate('/login');
        } catch (error) {
            alert(error.response?.data?.message || 'Registration failed. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    }

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            alert('Already Login Please Logout');
            navigate('/home');
        }
    }, [navigate])


    return (
        <form className="register-form" onSubmit={submitData}>
            <h3>Signup Now</h3>
            <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input type="text" id="name" name="name"
                    placeholder="Enter your full name" onChange={inputHandle} required />
            </div>

            <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" name="email"
                    placeholder="Enter your email" onChange={inputHandle} required />
            </div>

            <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input type="tel" id="phone" name="phone" maxLength={10}
                    placeholder="Enter your phone number" onChange={inputHandle} required />
            </div>

            <div className="form-group">
                <label htmlFor="password">Password</label>
                <input type="password" id="password" name="password"
                    placeholder="Enter your password" onChange={inputHandle} required />
            </div>

            <button type="submit" className="register-btn" disabled={isSubmitting}>
                {isSubmitting ? 'Signing up...' : 'Sign up'}
            </button>

            <div class="login-link">
                Already have an account? <Link to="/login">Login</Link>
            </div>

        </form>
    )
}
