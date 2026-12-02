
import React, { useState, useEffect } from "react";
import "./style.css";
import Logo from "../assets/logo.png";
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';
import avatar from "../assets/avatar.png";

const Header = () => {
    const navigate = useNavigate();

    const [islogin, setloginis] = useState(() => Boolean(localStorage.getItem('token')));

    useEffect(() => {
        const syncLoginState = () => setloginis(Boolean(localStorage.getItem('token')));
        window.addEventListener('auth-change', syncLoginState);
        window.addEventListener('storage', syncLoginState);
        return () => {
            window.removeEventListener('auth-change', syncLoginState);
            window.removeEventListener('storage', syncLoginState);
        };
    }, [])

    // logout 

    const token = localStorage.getItem('token');

    const [tokenIs] = useState({
        token,
    })

    const logout = async () => {
        try {
            const response = await api.delete('/deletetoken', { data: tokenIs });
            // console.log(response.data);
            if (response.data.status === 0) {
                alert(response.data.message);
                localStorage.removeItem('token');
                localStorage.removeItem('username');
                setloginis(false);
                navigate('/');
            }
        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    };

    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    // username 

    const usernameIs = localStorage.getItem('username');

    return (
        <header className="header">
            <div className="header-container">
                {/* Logo */}
                <a href="/" className="header-logo" onClick={closeMenu}>
                    <img src={Logo} alt="logo" />
                </a>

                {islogin ? (
                    <nav className={`nav-menu ${menuOpen ? "active" : ""}`}>
                        <Link to="/dashboard">Dashboard</Link>
                        <Link to="/">Add Blogs</Link>
                        <Link to="/">Edit Blogs</Link>
                        <Link to="/">Delete Blogs</Link>
                    </nav>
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
                            <div className="profilediv">
                                <img src={avatar} alt="avatar" ></img>
                                <h3>{usernameIs}</h3>
                            </div>
                            <div>
                                <Link
                                    to="" onClick={logout}
                                    className="nav-cta desktop-cta"
                                >
                                    Logout
                                </Link>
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

                {/* Mobile Menu Button */}
                <button
                    className={`menu-toggle ${menuOpen ? "open" : ""}`}
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation menu"
                    aria-expanded={menuOpen}
                    aria-controls="main-navigation"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
        </header>
    );
};

export default Header;
