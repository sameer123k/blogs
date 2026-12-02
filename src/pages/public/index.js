
import React, { useState } from "react";
import '../../css/style.css';

const blogPosts = [
    {
        id: 1,
        title: "How Fintech Is Transforming Digital Payments in India",
        excerpt:
            "Discover how modern fintech solutions are making digital payments faster, safer, and more accessible for businesses and customers.",
        category: "Fintech",
        date: "October 10, 2026",
        author: "Cyrus TechnoEdge",
        readTime: "6 min read",
        image:
            "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=80",
        featured: true,
    },
    {
        id: 2,
        title: "A Complete Guide to AEPS Services",
        excerpt:
            "Learn about Aadhaar Enabled Payment System services, their benefits, and how they support convenient banking access.",
        category: "AEPS",
        date: "October 05, 2026",
        author: "Cyrus TechnoEdge",
        readTime: "5 min read",
        image:
            "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=900&q=80",
    },
    {
        id: 3,
        title: "Understanding Domestic Money Transfer Services",
        excerpt:
            "Explore how domestic money transfer services simplify fund transfers and help businesses serve customers efficiently.",
        category: "DMT",
        date: "September 28, 2026",
        author: "Cyrus TechnoEdge",
        readTime: "7 min read",
        image:
            "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=900&q=80",
    },
    {
        id: 4,
        title: "Why Businesses Need Reliable Fintech Technology",
        excerpt:
            "Understand the role of reliable technology, secure transactions, and scalable infrastructure in growing a business.",
        category: "Technology",
        date: "September 20, 2026",
        author: "Cyrus TechnoEdge",
        readTime: "4 min read",
        image:
            "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=80",
    },
    {
        id: 5,
        title: "Digital Solutions for Credit Card Payments",
        excerpt:
            "Learn how digital payment solutions can simplify credit card payment processes and improve customer convenience.",
        category: "Payments",
        date: "September 14, 2026",
        author: "Cyrus TechnoEdge",
        readTime: "5 min read",
        image:
            "https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?auto=format&fit=crop&w=900&q=80",
    },
    {
        id: 6,
        title: "How Technology Is Changing Travel Bookings",
        excerpt:
            "Explore how online booking platforms make bus, flight, and hotel reservations easier for modern travelers.",
        category: "Travel",
        date: "September 08, 2026",
        author: "Cyrus TechnoEdge",
        readTime: "6 min read",
        image:
            "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=80",
    },
];

const categories = [
    "All",
    "Fintech",
    "AEPS",
    "DMT",
    "Technology",
    "Payments",
    "Travel",
];

const BlogListing = () => {
    const [activeCategory, setActiveCategory] = useState("All");
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);

    const postsPerPage = 6;

    const filteredPosts = blogPosts.filter((post) => {
        const matchesCategory =
            activeCategory === "All" ||
            post.category === activeCategory;

        const matchesSearch =
            post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());

        return matchesCategory && matchesSearch;
    });

    const totalPages = Math.ceil(
        filteredPosts.length / postsPerPage
    );

    const startIndex = (currentPage - 1) * postsPerPage;

    const visiblePosts = filteredPosts.slice(
        startIndex,
        startIndex + postsPerPage
    );

    const featuredPost = blogPosts.find((post) => post.featured);

    const handleCategoryChange = (category) => {
        setActiveCategory(category);
        setCurrentPage(1);
    };

    const handleSearch = (value) => {
        setSearchTerm(value);
        setCurrentPage(1);
    };

    return (
        <main className="blog-page">
            {/* Hero Section */}
            <section className="blog-hero">
                <div className="blog-hero-content">
                    <span className="blog-eyebrow">
                        INSIGHTS & KNOWLEDGE
                    </span>

                    <h1>
                        Explore Our <span>Latest Blogs</span>
                    </h1>

                    <p>
                        Stay informed with the latest insights on fintech,
                        digital payments, banking technology, and travel solutions.
                    </p>

                    <div className="blog-breadcrumb">
                        <a href="/">Home</a>
                        <span>/</span>
                        <span>Blogs</span>
                    </div>
                </div>
            </section>

            <div className="blog-container">
                {/* Featured Blog */}
                {featuredPost && activeCategory === "All" &&
                    searchTerm.trim() === "" && (
                        <section className="featured-blog">
                            <div className="featured-image">
                                <img
                                    src={featuredPost.image}
                                    alt={featuredPost.title}
                                />
                                <span className="featured-label">
                                    Featured Article
                                </span>
                            </div>

                            <div className="featured-content">
                                <span className="blog-category">
                                    {featuredPost.category}
                                </span>

                                <h2>{featuredPost.title}</h2>

                                <p>{featuredPost.excerpt}</p>

                                <div className="blog-meta">
                                    <span>{featuredPost.author}</span>
                                    <span>{featuredPost.date}</span>
                                    <span>{featuredPost.readTime}</span>
                                </div>

                                <a href={`/blogs/${featuredPost.id}`} className="read-more">
                                    Read Article <span>→</span>
                                </a>
                            </div>
                        </section>
                    )}

                {/* Blog Toolbar */}
                <section className="blog-toolbar">
                    <div className="blog-section-heading">
                        <span className="blog-eyebrow">OUR LATEST ARTICLES</span>
                        <h2>Knowledge Hub</h2>
                        <p>Ideas, updates, and insights for your business.</p>
                    </div>

                    <div className="blog-search">
                        <span aria-hidden="true">⌕</span>
                        <input
                            type="search"
                            placeholder="Search articles..."
                            value={searchTerm}
                            onChange={(event) => handleSearch(event.target.value)}
                            aria-label="Search blog articles"
                        />
                    </div>
                </section>

                {/* Category Filters */}
                <div className="blog-categories">
                    {categories.map((category) => (
                        <button
                            key={category}
                            type="button"
                            className={
                                activeCategory === category ? "active" : ""
                            }
                            onClick={() => handleCategoryChange(category)}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Blog Cards */}
                <section className="blog-grid">
                    {visiblePosts.length > 0 ? (
                        visiblePosts.map((post) => (
                            <article className="blog-card" key={post.id}>
                                <a
                                    href={`/blogs/${post.id}`}
                                    className="blog-card-image"
                                    aria-label={`Read ${post.title}`}
                                >
                                    <img src={post.image} alt={post.title} />
                                    <span className="blog-card-category">
                                        {post.category}
                                    </span>
                                </a>

                                <div className="blog-card-content">
                                    <div className="blog-card-date">
                                        <span>{post.date}</span>
                                        <span>{post.readTime}</span>
                                    </div>

                                    <h3>
                                        <a href={`/blogs/${post.id}`}>
                                            {post.title}
                                        </a>
                                    </h3>

                                    <p>{post.excerpt}</p>

                                    <div className="blog-card-footer">
                                        <span>{post.author}</span>
                                        <a
                                            href={`/blogs/${post.id}`}
                                            aria-label={`Read ${post.title}`}
                                        >
                                            Read More <span>→</span>
                                        </a>
                                    </div>
                                </div>
                            </article>
                        ))
                    ) : (
                        <div className="blog-empty">
                            <h3>No articles found</h3>
                            <p>
                                Try another search term or select a different category.
                            </p>
                            <button
                                type="button"
                                onClick={() => {
                                    setSearchTerm("");
                                    handleCategoryChange("All");
                                }}
                            >
                                Clear Filters
                            </button>
                        </div>
                    )}
                </section>

                {/* Pagination */}
                {totalPages > 1 && (
                    <nav className="blog-pagination" aria-label="Blog pagination">
                        <button
                            type="button"
                            disabled={currentPage === 1}
                            onClick={() =>
                                setCurrentPage((page) => page - 1)
                            }
                        >
                            ← Previous
                        </button>

                        {Array.from(
                            { length: totalPages },
                            (_, index) => index + 1
                        ).map((page) => (
                            <button
                                type="button"
                                key={page}
                                className={currentPage === page ? "active" : ""}
                                aria-current={
                                    currentPage === page ? "page" : undefined
                                }
                                onClick={() => setCurrentPage(page)}
                            >
                                {page}
                            </button>
                        ))}

                        <button
                            type="button"
                            disabled={currentPage === totalPages}
                            onClick={() =>
                                setCurrentPage((page) => page + 1)
                            }
                        >
                            Next →
                        </button>
                    </nav>
                )}
            </div>
        </main>
    );
};

export default BlogListing;
