import React, { useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import DashboardContent from "./components/DashboardContent";
import Footer from "../../components/footer";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import AllBlogs from "./pages/AllBlogs";
import Categories from "./pages/Categories";
import Comments from "./pages/Comments";
import Users from "./pages/Users";
import Reports from "./pages/Reports";
import ProfileSettings from "./pages/ProfileSettings";
import ChangePassword from "./pages/ChangePassword";
import LoginHistory from "./pages/LoginHistory";
import DeleteAccount from "./pages/DeleteAccount";
import Notifications from "./pages/Notifications";
import Settings from "./pages/Settings";
import "./css/dashboard.css";

const adminPages = [
    { path: "blogs", title: "All Blogs", component: <AllBlogs /> },
    { path: "categories", title: "Categories", component: <Categories /> },
    { path: "comments", title: "Comments", component: <Comments /> },
    { path: "users", title: "Users", component: <Users /> },
    { path: "reports", title: "Reports", component: <Reports /> },
    { path: "profile", title: "Profile Settings", component: <ProfileSettings /> },
    { path: "password", title: "Change Password", component: <ChangePassword /> },
    { path: "login-history", title: "Login History", component: <LoginHistory /> },
    { path: "delete-account", title: "Delete Account", component: <DeleteAccount /> },
    { path: "notifications", title: "Notifications", component: <Notifications /> },
    { path: "settings", title: "Settings", component: <Settings /> },
];

const isDesktopViewport = () =>
    typeof window.matchMedia === "function"
        && window.matchMedia("(min-width: 769px)").matches;

const Dashboard = () => {
    const location = useLocation();
    const [sidebarOpen, setSidebarOpen] = useState(
        isDesktopViewport
    );

    useEffect(() => {
        if (typeof window.matchMedia !== "function") {
            return undefined;
        }

        const breakpoint = window.matchMedia("(min-width: 769px)");
        const handleBreakpointChange = (event) => setSidebarOpen(event.matches);

        breakpoint.addEventListener("change", handleBreakpointChange);
        return () => breakpoint.removeEventListener("change", handleBreakpointChange);
    }, []);

    const currentPage = adminPages.find(
        (page) => location.pathname === `/dashboard/${page.path}`
    );
    const pageTitle = currentPage ? currentPage.title : "Dashboard";
    const handleNavigate = () => {
        if (!isDesktopViewport()) {
            setSidebarOpen(false);
        }
    };

    return (
        <div className="dashboard-wrapper">
            <Sidebar
                open={sidebarOpen}
                onNavigate={handleNavigate}
            />
            {sidebarOpen && !isDesktopViewport() && (
                <button
                    className="dashboard-sidebar-backdrop"
                    aria-label="Close dashboard menu"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            <div className="dashboard-main">
                <div className="dashboard-header" role="presentation">
                    <button
                        className="dashboard-menu-toggle"
                        type="button"
                        aria-label={sidebarOpen ? "Close dashboard menu" : "Open dashboard menu"}
                        aria-expanded={sidebarOpen}
                        aria-controls="dashboard-sidebar"
                        onClick={() => setSidebarOpen((isOpen) => !isOpen)}
                    >
                        {sidebarOpen ? <CloseIcon /> : <MenuIcon />}
                    </button>
                    <h1>{pageTitle}</h1>
                </div>

                <div className="dashboard-page-content">
                    <Routes>
                        <Route index element={<DashboardContent />} />
                        {adminPages.map((page) => (
                            <Route
                                key={page.path}
                                path={page.path}
                                element={page.component}
                            />
                        ))}
                        <Route
                            path="*"
                            element={<div className="admin-page-not-found"><h2>Page not found</h2></div>}
                        />
                    </Routes>
                    <Footer />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;