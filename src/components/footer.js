
import React from "react";
import "./style.css";
import Logo from "../assets/logo.png";

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';



const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="site-footer">
            <div className="footer-container">

                <Box sx={{ flexGrow: 1 }}>
                    <Grid container spacing={2}>
                        <Grid size={12}>
                            {/* Company Information */}
                            <div className="footer-about">
                                <a href="/" className="footer-logo">
                                    <img src={Logo} alt="logo" />
                                </a>

                                <p className="footer-description">
                                    A powerful, user-friendly, and feature-rich blog management platform designed to simplify content creation, streamline blog management, and make publishing effortless. Create, edit, organize, and manage your blog posts with ease while keeping your content structured, engaging, and up to date.
                                </p>

                            </div>
                        </Grid>
                    </Grid>
                </Box>

            </div>

            {/* Bottom Bar */}
            <div className="footer-bottom">
                <div className="footer-bottom-container">
                    <p>
                        © {currentYear} BlogSphere | Developed by <strong>Mr. Sameer Khan</strong>
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
