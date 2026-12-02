import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import DashboardContent from "./components/DashboardContent";
import "./css/dashboard.css";

const Dashboard = () => {

    const [open, setOpen] = useState(true);

    const toggleSidebar = () => {
        setOpen(!open);
    };

    return (
        <div className="dashboard-wrapper">

            {/* Sidebar */}
            <Sidebar open={open} />

            {/* Main Dashboard */}
            <div className={`dashboard-main ${open ? "sidebar-open" : "sidebar-close"}`}>

                {/* Header */}
                {/* <Header toggleSidebar={toggleSidebar} /> */}

                {/* Main Content */}
                <DashboardContent />

            </div>

        </div>
    );
};

export default Dashboard;