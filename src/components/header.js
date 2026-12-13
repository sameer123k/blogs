
import React, { useState, useEffect } from "react";
import "./style.css";
import Logo from "../assets/logo.png";
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';
import avatar from "../assets/avatar.png";

const Header = () => {
    const navigate = useNavigate();

    const [islogin, setloginis] = useState(() => Boolean(localStorage.getItem('token')));
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    useEffect(() => {
        const syncLoginState = () => setloginis(Boolean(localStorage.getItem('token')));
        window.addEventListener('auth-change', syncLoginState);
        window.addEventListener('storage', syncLoginState);
        return () => {
            window.removeEventListener('auth-change', syncLoginState);
            window.removeEventListener('storage', syncLoginState);
        };
    }, [])

    const logout = async (event) => {
        event.preventDefault();

        if (isLoggingOut) {
            return;
        }

        setIsLoggingOut(true);

        try {
            const token = localStorage.getItem('token');
            const response = await api.delete(process.env.REACT_APP_deletetoken, {
                data: { token },
            });
            if (response.data.status === 0) {
                localStorage.removeItem('token');
                localStorage.removeItem('username');
                localStorage.removeItem('useremail');
                window.dispatchEvent(new Event('auth-change'));
                setloginis(false);
                alert(response.data.message);
                navigate('/');
            } else {
                alert(response.data.message || 'Logout failed.');
            }
        } catch (error) {
            const message = error.response?.data?.message || 'Logout failed. Please try again.';
            console.error('Logout failed:', error.response?.data || error.message);
            alert(message);
        } finally {
            setIsLoggingOut(false);
        }
    };

    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    const usernameIs = localStorage.getItem('username');

    return (
        <header className="header">
            <div className="header-container">
                {/* Logo */}
                <a href="/" className="header-logo" onClick={closeMenu}>
                    <img src={Logo} alt="logo" />
                </a>

                {islogin ? (
                    <></>
                ) : (

                    <nav className={`nav-menu ${menuOpen ? "active" : ""}`}>
                        <Link to="/" onClick={closeMenu}>Home</Link>
                        <Link to="#" onClick={closeMenu}>Latest Blogs</Link>
                        <Link to="#" onClick={closeMenu}>Categories</Link>
                        <Link to="#" onClick={closeMenu}>Contact Us</Link>
                    </nav>
                )}


                <div>
                    {islogin ? (
                        <div className="afterLogin">
                            <a href="/dashboard" className="profilediv">
                                <img src={avatar} alt="" />
                                <span className="profile-copy">
                                    <span className="profile-greeting">Welcome back</span>
                                    <h3>{usernameIs || "User"}</h3>
                                </span>
                            </a>
                            <div>
                                <button
                                    type="button"
                                    onClick={logout}
                                    className="nav-cta desktop-cta"
                                    disabled={isLoggingOut}
                                >
                                    {isLoggingOut ? 'Logging out...' : 'Logout'}
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="loginSignupBtn">
                            <Link
                                to="/login"
                                className="nav-cta desktop-cta"
                            >
                                Login
                            </Link>

                            <Link
                                to="/register"
                                className="nav-cta desktop-cta"
                            >
                                Signup
                            </Link>
                        </div>
                    )
                    }
                </div>
            </div>
        </header>
    );
};

export default Header;
