import React, { useEffect, useState } from "react";
import Grid from "@mui/material/Grid";
import api from "../../../api";
import "./Categories.css";

const createSlug = (value) =>
    value
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

export default function Categories() {
    const [categories, setCategories] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [categoryName, setCategoryName] = useState("");
    const [slug, setSlug] = useState("");
    const [description, setDescription] = useState("");
    const [parentCategory, setParentCategory] = useState("");
    const [status, setStatus] = useState("active");
    const [message, setMessage] = useState("");
    const [selectedCategory, setSelectedCategory] = useState({ user: "" });

    const fetchCategories = async () => {
        try {
            setIsLoading(true);
            const response = await api.get(process.env.REACT_APP_categoryFetch);
            const payload = response.data;
            const list = [
                payload,
                payload?.categories,
                payload?.data,
                payload?.data?.categories,
            ].find(Array.isArray);

            if (!list) {
                throw new TypeError("The categories API did not return a category array.");
            }
            setCategories(list);
            setMessage("");
        } catch (error) {
            console.error("Failed to load categories:", error);
            setMessage(error instanceof TypeError
                ? "The categories API returned an unexpected response format."
                : "Unable to load categories.");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const handleNameChange = (event) => {
        const value = event.target.value;
        setCategoryName(value);
        setSlug(createSlug(value));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        const submittedName = categoryName.trim();
        setIsSubmitting(true);
        setMessage("");
        try {
            await api.post(process.env.REACT_APP_categoryAdd, {
                name: categoryName,
                slug,
                description,
                parent: parentCategory,
                status,
            });
            setCategoryName("");
            setSlug("");
            setDescription("");
            setParentCategory("");
            setStatus("active");
            await fetchCategories();
            setMessage(`${submittedName} was added successfully.`);
        } catch (error) {
            setMessage(error.response?.data?.message || "Unable to add category.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const deleteCat = async (categoryId) => {
        const payload = {
            user: `${categoryId}`
        };

        try {
            const response = await api.delete(
                process.env.REACT_APP_deleteCategory,
                payload
            );

            if (response.data.sts === 0) {
                alert(response.data.message);

                setCategories(prev =>
                    prev.filter(item => item._id !== categoryId)
                );
            }

        } catch (error) {
            console.log(error);
        }
    };

    return (
        <section className="admin-module-page categories-page">
            <header className="categories-page-header">
                <div>
                    <h2>Categories</h2>
                    <p>Create and organize categories for blog posts.</p>
                </div>
                <span className="categories-count">New category</span>
            </header>

            <form className="category-form" onSubmit={handleSubmit}>
                <Grid container spacing={3}>
                    <Grid size={{ xs: 12, lg: 8 }}>
                        <div className="category-form-card">
                            <div className="category-section-heading">
                                <h3>Category details</h3>
                                <p>Enter the basic information displayed across the blog.</p>
                            </div>

                            <Grid container columnSpacing={3} rowSpacing={2}>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <label className="category-field" htmlFor="category-name">
                                        <span>Name <b>*</b></span>
                                        <input
                                            id="category-name"
                                            name="name"
                                            type="text"
                                            value={categoryName}
                                            onChange={handleNameChange}
                                            placeholder="e.g. Technology"
                                            required
                                        />
                                    </label>
                                </Grid>

                                <Grid size={{ xs: 12, md: 6 }}>
                                    <label className="category-field" htmlFor="category-slug">
                                        <span>Slug</span>
                                        <input
                                            id="category-slug"
                                            name="slug"
                                            type="text"
                                            value={slug}
                                            onChange={(event) => setSlug(event.target.value)}
                                            placeholder="category-slug"
                                        />
                                    </label>
                                </Grid>

                                <Grid size={12}>
                                    <label className="category-field" htmlFor="category-description">
                                        <span>Description</span>
                                        <textarea
                                            id="category-description"
                                            name="description"
                                            value={description}
                                            onChange={(event) => setDescription(event.target.value)}
                                            placeholder="Write a short description..."
                                            rows="5"
                                            maxLength="250"
                                        />
                                        <small>{description.length}/250 characters</small>
                                    </label>
                                </Grid>
                            </Grid>
                        </div>
                    </Grid>

                    <Grid size={{ xs: 12, lg: 4 }}>
                        <aside className="category-form-card category-settings">
                            <div className="category-section-heading">
                                <h3>Settings</h3>
                                <p>Configure category visibility.</p>
                            </div>

                            <label className="category-field" htmlFor="parent-category">
                                <span>Parent category</span>
                                <select
                                    id="parent-category"
                                    value={parentCategory}
                                    onChange={(event) => setParentCategory(event.target.value)}
                                >
                                    <option value="">None (top level)</option>
                                    {categories.map((category) => (
                                        <option key={category._id || category.slug} value={category.slug}>
                                            {category.name}
                                        </option>
                                    ))}
                                </select>
                            </label>

                            <fieldset className="category-status">
                                <legend>Status</legend>
                                <label>
                                    <input
                                        type="radio"
                                        name="status"
                                        value="active"
                                        checked={status === "active"}
                                        onChange={(event) => setStatus(event.target.value)}
                                    />
                                    <span>Active</span>
                                </label>
                                <label>
                                    <input
                                        type="radio"
                                        name="status"
                                        value="draft"
                                        checked={status === "draft"}
                                        onChange={(event) => setStatus(event.target.value)}
                                    />
                                    <span>Draft</span>
                                </label>
                            </fieldset>
                        </aside>
                    </Grid>
                </Grid>

                <div className="category-form-actions">
                    {message && <span className="category-success" role="status">{message}</span>}
                    <button className="category-button category-button-secondary" type="reset" onClick={() => {
                        setCategoryName("");
                        setSlug("");
                        setDescription("");
                        setParentCategory("");
                        setStatus("active");
                        setMessage("");
                    }}>
                        Cancel
                    </button>
                    <button className="category-button category-button-primary" type="submit">
                        {isSubmitting ? "Adding..." : "Add category"}
                    </button>
                </div>
            </form>

            <section className="categories-table-section" aria-labelledby="categories-list-heading">
                <div className="categories-table-heading">
                    <div>
                        <h3 id="categories-list-heading">All categories</h3>
                        <p>Manage categories used across blog posts.</p>
                    </div>
                    <span className="categories-table-count">{categories.length} categories</span>
                </div>

                <div className="categories-table-wrapper">
                    {isLoading && <p>Loading categories...</p>}
                    {!isLoading && categories.length === 0 && <p>No categories found.</p>}
                    {!isLoading && categories.length > 0 && (
                        <table className="categories-table">
                            <thead>
                                <tr>
                                    <th scope="col">Category</th>
                                    <th scope="col">Slug</th>
                                    <th scope="col">Parent</th>
                                    <th scope="col">Posts</th>
                                    <th scope="col">Status</th>
                                    <th scope="col"><span className="categories-action-heading">Actions</span></th>
                                </tr>
                            </thead>
                            <tbody>
                                {categories.map((category) => {
                                    const parent = categories.find((item) => item.slug === category.parent);
                                    const categoryStatus = category.status || "active";
                                    return (
                                        <tr key={category._id || category.slug}>
                                            <td>
                                                <div className="category-name-cell">
                                                    <span className="category-initial" aria-hidden="true">
                                                        {category.name.charAt(0)}
                                                    </span>
                                                    <div>
                                                        <strong>{category.name}</strong>
                                                        <small>{category.description || ""}</small>
                                                    </div>
                                                </div>
                                            </td>
                                            <td><code>{category.slug}</code></td>
                                            <td>{parent?.name || "—"}</td>
                                            <td>{category.posts || 0}</td>
                                            <td>
                                                <span className={`category-status-badge ${categoryStatus.toLowerCase()}`}>
                                                    {categoryStatus.charAt(0).toUpperCase() + categoryStatus.slice(1)}
                                                </span>
                                            </td>
                                            <td>
                                                <div className="category-row-actions">
                                                    <button type="button">Edit</button>
                                                    <button type="button" className="category-delete-action" onClick={() => deleteCat(category._id)}>Delete</button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    )}
                </div>
            </section>
        </section>
    );
}
