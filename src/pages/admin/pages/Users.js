import React, { useEffect, useState } from "react";
import api from "../../../api";
import "./Users.css";

export default function Users() {
    const [usersData, setUsersData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [loadError, setLoadError] = useState("");

    useEffect(() => {
        let isMounted = true;

        const getData = async () => {
            try {
                const response = await api.get(process.env.REACT_APP_getallusers);
                const payload = response.data;
                const users = [
                    payload,
                    payload?.users,
                    payload?.data,
                    payload?.data?.users,
                    payload?.result,
                ].find(Array.isArray);

                if (!users) {
                    throw new TypeError("The users API did not return a user array.");
                }

                if (isMounted) {
                    setUsersData(users);
                }
            } catch (error) {
                console.error("Failed to load users:", error);
                if (isMounted) {
                    setLoadError(error instanceof TypeError
                        ? "The users API returned an unexpected response format."
                        : "Unable to load users. Please try again later.");
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        };

        getData();
        return () => {
            isMounted = false;
        };
    }, []);

    return (
        <section className="admin-module-page users-page">
            <header className="users-page-header">
                <div>
                    <h2>Users</h2>
                    <p>View and manage registered users.</p>
                </div>
                {!isLoading && !loadError && (
                    <span className="users-count">
                        {usersData.length} {usersData.length === 1 ? "user" : "users"}
                    </span>
                )}
            </header>

            {isLoading ? (
                <p className="users-message" role="status">Loading users...</p>
            ) : loadError ? (
                <p className="users-message users-message-error" role="alert">{loadError}</p>
            ) : usersData.length === 0 ? (
                <p className="users-message">No users found.</p>
            ) : (
                <div className="users-table-wrapper">
                    <table className="users-table">
                        <thead>
                            <tr>
                                <th scope="col">User</th>
                                <th scope="col">Email address</th>
                                <th scope="col">Phone</th>
                            </tr>
                        </thead>
                        <tbody>
                            {usersData.map((user, index) => {
                                const name = typeof user?.name === "string" && user.name.trim()
                                    ? user.name.trim()
                                    : "Unknown user";
                                const initials = name
                                    .split(/\s+/)
                                    .slice(0, 2)
                                    .map((part) => part[0])
                                    .join("")
                                    .toUpperCase();

                                return (
                                    <tr key={user?._id || user?.id || user?.email || index}>
                                        <td>
                                            <div className="users-primary">
                                                <span className="users-avatar" aria-hidden="true">
                                                    {initials}
                                                </span>
                                                <span className="users-name">{name}</span>
                                            </div>
                                        </td>
                                        <td>{user?.email || "—"}</td>
                                        <td>{user?.phone || "—"}</td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}
        </section>
    );
}
