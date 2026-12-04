import React, { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import DashboardContent from "./components/DashboardContent";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import "./css/dashboard.css";

const Dashboard = () => {
    const [sidebarOpen, setSidebarOpen] = useState(
        () => window.matchMedia("(min-width: 769px)").matches
    );

    useEffect(() => {
        const breakpoint = window.matchMedia("(min-width: 769px)");
        const handleBreakpointChange = (event) => setSidebarOpen(event.matches);

        breakpoint.addEventListener("change", handleBreakpointChange);
        return () => breakpoint.removeEventListener("change", handleBreakpointChange);
    }, []);

    return (
        <div className="dashboard-wrapper">

            {/* Sidebar */}
            <Sidebar open={sidebarOpen} />
            {sidebarOpen && (
                <button
                    className="dashboard-sidebar-backdrop"
                    aria-label="Close dashboard menu"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Main Dashboard */}
            <div className="dashboard-main">

                {/* Header */}
                <header className="dashboard-header">
                    <button
                        className="dashboard-menu-toggle"
                        type="button"
                        aria-label={sidebarOpen ? "Close dashboard menu" : "Open dashboard menu"}
                        aria-expanded={sidebarOpen}
                        aria-controls="dashboard-sidebar"
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                    >
                        {sidebarOpen ? <CloseIcon /> : <MenuIcon />}
                    </button>
                    <h1>Dashboard</h1>
                </header>

                {/* Main Content */}
                <DashboardContent />

            </div>

        </div>
    );
};

export default Dashboard;