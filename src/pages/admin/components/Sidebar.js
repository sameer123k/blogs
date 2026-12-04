
import React from "react";
import { NavLink } from "react-router-dom";

import DashboardIcon from "@mui/icons-material/Dashboard";
import ArticleIcon from "@mui/icons-material/Article";
import CategoryIcon from "@mui/icons-material/Category";
import CommentIcon from "@mui/icons-material/Comment";
import PeopleIcon from "@mui/icons-material/People";
import BarChartIcon from "@mui/icons-material/BarChart";
import SettingsIcon from "@mui/icons-material/Settings";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import KeyIcon from "@mui/icons-material/Key";
import PasswordIcon from "@mui/icons-material/Password";
import DeleteIcon from "@mui/icons-material/Delete";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";

export const sidebarSections = [
  {
    title: "BLOG MANAGEMENT",
    items: [
      { title: "Dashboard", icon: <DashboardIcon />, path: "/dashboard" },
      { title: "All Blogs", icon: <ArticleIcon />, path: "/dashboard/blogs" },
      { title: "Categories", icon: <CategoryIcon />, path: "/dashboard/categories" },
      { title: "Comments", icon: <CommentIcon />, path: "/dashboard/comments" },
      { title: "Users", icon: <PeopleIcon />, path: "/dashboard/users" },
      { title: "Reports", icon: <BarChartIcon />, path: "/dashboard/reports" },
    ],
  },
  {
    title: "PROFILE SETTINGS",
    items: [
      { title: "Profile Settings", icon: <AccountCircleIcon />, path: "/dashboard/profile" },
      { title: "Change Password", icon: <KeyIcon />, path: "/dashboard/password" },
      { title: "Login History", icon: <PasswordIcon />, path: "/dashboard/login-history" },
      { title: "Delete Account", icon: <DeleteIcon />, path: "/dashboard/delete-account" },
      { title: "Notifications", icon: <NotificationsActiveIcon />, path: "/dashboard/notifications" },
      { title: "Settings", icon: <SettingsIcon />, path: "/dashboard/settings" },
    ],
  },
];

export default function Sidebar({ open, onNavigate }) {
  return (
    <aside
      id="dashboard-sidebar"
      className={`sidebar-drawer ${open ? "sidebar-open" : "sidebar-closed"}`}
      aria-label="Dashboard sidebar"
    >

      <nav className="sidebar-menu" aria-label="Admin pages">
        {sidebarSections.map((section) => (
          <section className="sidebar-section" key={section.title}>
            <h5 className="sidebar-label">{section.title}</h5>
            <ul className="sidebar-list">
              {section.items.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    end={item.path === "/dashboard"}
                    className={({ isActive }) => `sidebar-link${isActive ? " active-menu" : ""}`}
                    onClick={onNavigate}
                  >
                    <span className="sidebar-icon">{item.icon}</span>
                    <span className="sidebar-text">{item.title}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </nav>
    </aside>
  );
}
