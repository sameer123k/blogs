
import React from "react";
import Grid from "@mui/material/Grid";
import { Link } from "react-router-dom";

import DashboardIcon from "@mui/icons-material/Dashboard";
import ArticleIcon from "@mui/icons-material/Article";
import CategoryIcon from "@mui/icons-material/Category";
import CommentIcon from "@mui/icons-material/Comment";
import PeopleIcon from "@mui/icons-material/People";
import BarChartIcon from "@mui/icons-material/BarChart";
import SettingsIcon from "@mui/icons-material/Settings";

export default function Sidebar({ open }) {

  const menuItems = [
    { title: "Dashboard", icon: <DashboardIcon />, path: "/dashboard" },
    { title: "All Blogs", icon: <ArticleIcon />, path: "/blogs" },
    { title: "Categories", icon: <CategoryIcon />, path: "/categories" },
    { title: "Comments", icon: <CommentIcon />, path: "/comments" },
    { title: "Users", icon: <PeopleIcon />, path: "/users" },
    { title: "Analytics", icon: <BarChartIcon />, path: "/analytics" },
    { title: "Settings", icon: <SettingsIcon />, path: "/settings" }
  ];

  return (
    <aside
      id="dashboard-sidebar"
      className={`sidebar-drawer ${open ? "sidebar-open" : "sidebar-closed"}`}
    >

      <Grid container>

        <Grid size={12}>
          <div className="sidebar-logo">
            <h2>BlogAdmin</h2>
          </div>
        </Grid>

        <Grid size={12}>
          <div className="sidebar-menu">

            <h5 className="sidebar-label">
              BLOG MANAGEMENT
            </h5>

            <ul className="sidebar-list">

              {menuItems.map((item, index) => (
                <li key={index}>

                  <Link
                    to={item.path}
                    className={`sidebar-link ${index === 0 ? "active-menu" : ""}`}
                  >

                    <span className="sidebar-icon">
                      {item.icon}
                    </span>

                    <span className="sidebar-text">
                      {item.title}
                    </span>

                  </Link>

                </li>
              ))}

            </ul>

          </div>
        </Grid>

      </Grid>

    </aside>
  );
}
