
import React from "react";
import { Box, Grid } from "@mui/material";

import ArticleIcon from "@mui/icons-material/Article";
import PublishIcon from "@mui/icons-material/Publish";
import DraftsIcon from "@mui/icons-material/Drafts";
import CategoryIcon from "@mui/icons-material/Category";
import VisibilityIcon from "@mui/icons-material/Visibility";
import CommentIcon from "@mui/icons-material/Comment";


export default function DashboardContent() {

  const stats = [
    {
      title: "Total Blogs",
      value: "250",
      percentage: "+12.5%",
      icon: <ArticleIcon />,
      color: "purple"
    },
    {
      title: "Published Blogs",
      value: "180",
      percentage: "+8.2%",
      icon: <PublishIcon />,
      color: "green"
    },
    {
      title: "Draft Blogs",
      value: "45",
      percentage: "+5.4%",
      icon: <DraftsIcon />,
      color: "orange"
    },
    {
      title: "Categories",
      value: "25",
      percentage: "+2.5%",
      icon: <CategoryIcon />,
      color: "blue"
    }
  ];

  const blogs = [
    {
      id: 1,
      title: "Top 10 Web Development Trends in 2026",
      author: "Rahul Sharma",
      category: "Technology",
      date: "02 Dec 2026",
      views: "2,450",
      status: "Published"
    },
    {
      id: 2,
      title: "How to Improve Your Website UI/UX",
      author: "Amit Kumar",
      category: "Design",
      date: "01 Dec 2026",
      views: "1,850",
      status: "Draft"
    },
    {
      id: 3,
      title: "Complete Guide to React Development",
      author: "Priya Singh",
      category: "Development",
      date: "30 Nov 2026",
      views: "3,200",
      status: "Published"
    },
    {
      id: 4,
      title: "SEO Strategies for Better Google Ranking",
      author: "Vikas Jain",
      category: "SEO",
      date: "29 Nov 2026",
      views: "1,250",
      status: "Pending"
    },
    {
      id: 5,
      title: "Modern Website Design Inspiration",
      author: "Ankit Verma",
      category: "Design",
      date: "28 Nov 2026",
      views: "980",
      status: "Published"
    }
  ];

  const comments = [
    {
      id: 1,
      name: "Rahul Sharma",
      message: "Very informative article. Thanks for sharing!",
      blog: "React Development Guide",
      time: "10 minutes ago"
    },
    {
      id: 2,
      name: "Priya Singh",
      message: "Great explanation and useful tips.",
      blog: "UI/UX Design Tips",
      time: "30 minutes ago"
    },
    {
      id: 3,
      name: "Amit Kumar",
      message: "Looking forward to more articles.",
      blog: "Web Development Trends",
      time: "1 hour ago"
    }
  ];

  return (
    <Box className="blog-dashboard">

      {/* Welcome Section */}
      <section className="dashboard-welcome">
        <div>
          <h2>Welcome Back, Admin!</h2>
          <p>
            Here's an overview of your blog management system.
          </p>
        </div>

        <button className="primary-btn">
          + Create New Blog
        </button>
      </section>

      {/* Statistics */}
      <section className="dashboard-stats">

        <Grid container spacing={3}>
          {stats.map((item, index) => (
            <Grid size={{ xs: 12, sm: 6, lg: 3 }} key={index}>
              <div className="stat-card">

                <div className="stat-content">
                  <p>{item.title}</p>
                  <h3>{item.value}</h3>
                  <span>{item.percentage} from last month</span>
                </div>

                <div className={`stat-icon ${item.color}`}>
                  {item.icon}
                </div>

              </div>
            </Grid>
          ))}
        </Grid>

      </section>

      {/* Quick Overview */}
      <section className="overview-grid">

        <div className="overview-box">
          <div className="overview-icon purple">
            <VisibilityIcon />
          </div>
          <div>
            <p>Total Blog Views</p>
            <h3>45,850</h3>
          </div>
        </div>

        <div className="overview-box">
          <div className="overview-icon blue">
            <CommentIcon />
          </div>
          <div>
            <p>Total Comments</p>
            <h3>1,280</h3>
          </div>
        </div>

      </section>

      {/* Recent Blogs */}
      <section className="dashboard-section">

        <div className="section-header">
          <div>
            <h3>Recent Blog Posts</h3>
            <p>Manage and monitor your latest blog posts.</p>
          </div>

          <button className="outline-btn">
            View All Blogs
          </button>
        </div>

        <div className="table-responsive">
          <table className="blog-table">

            <thead>
              <tr>
                <th>Blog Title</th>
                <th>Author</th>
                <th>Category</th>
                <th>Date</th>
                <th>Views</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {blogs.map((blog) => (
                <tr key={blog.id}>
                  <td className="blog-title">
                    {blog.title}
                  </td>

                  <td>{blog.author}</td>
                  <td>{blog.category}</td>
                  <td>{blog.date}</td>
                  <td>{blog.views}</td>

                  <td>
                    <span className={`status ${blog.status.toLowerCase()}`}>
                      {blog.status}
                    </span>
                  </td>

                  <td>
                    <button className="action-btn">
                      View
                    </button>
                    <button className="action-btn">
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>

      </section>

      {/* Recent Comments */}
      <section className="dashboard-section comments-section">

        <div className="section-header">
          <div>
            <h3>Recent Comments</h3>
            <p>Latest comments from your readers.</p>
          </div>

          <button className="outline-btn">
            View All
          </button>
        </div>

        <div className="comments-list">

          {comments.map((comment) => (
            <div className="comment-item" key={comment.id}>

              <div className="comment-avatar">
                {comment.name.charAt(0)}
              </div>

              <div className="comment-content">
                <h4>{comment.name}</h4>

                <p>{comment.message}</p>

                <span>
                  On: {comment.blog} · {comment.time}
                </span>
              </div>

              <button className="approve-btn">
                Approve
              </button>

            </div>
          ))}

        </div>

      </section>

    </Box>
  );
}
