import React from "react";

export default function AdminPageLayout({ title, description }) {
    return (
        <section className="admin-module-page">
            <header className="admin-module-page-header">
                <h2>{title}</h2>
                <p>{description}</p>
            </header>
        </section>
    );
}
