import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

import "../pagesCss/AdminDashboard.css";

function AdminDashboard() {

    const navigate = useNavigate();

    const [subjects, setSubjects] = useState([]);
    const [resources, setResources] = useState([]);

    const [loading, setLoading] = useState(true);

    // =========================
    // FETCH DASHBOARD DATA
    // =========================

    useEffect(() => {

        const fetchDashboardData = async () => {

            try {

                const [subjectsResponse, resourcesResponse] =
                    await Promise.all([
                        axios.get("http://localhost:3000/api/subjects"),
                        axios.get("http://localhost:3000/api/resources")
                    ]);

                setSubjects(subjectsResponse.data.subjects || []);

                setResources(resourcesResponse.data.resources || []);

            } catch (error) {

                console.error("Dashboard data error:", error);

                alert("Failed to load dashboard data.");

            } finally {

                setLoading(false);

            }

        };

        fetchDashboardData();

    }, []);


    // =========================
    // LOGOUT
    // =========================

    function handleLogout() {

        axios({
            url: "http://localhost:3000/api/auth/logout",
            method: "post",
            data: {}
        })
            .then(() => {

                navigate("/login");

            })
            .catch((err) => {

                console.error(err);

                alert("Logout failed");

            });

    }


    // =========================
    // RECENT RESOURCES
    // =========================

    const recentResources = [...resources]
        .reverse()
        .slice(0, 3);


    return (

        <div className="admin-page">

            {/* =========================
                SIDEBAR
            ========================= */}

            <aside className="admin-sidebar">

                <div className="admin-brand">

                    <div className="admin-logo">
                        🎓
                    </div>

                    <div>

                        <h2>MCA Portal</h2>

                        <span>
                            Admin Panel
                        </span>

                    </div>

                </div>


                <nav className="admin-navigation">

                    <Link
                        to="/admin"
                        className="admin-nav-link active"
                    >

                        <span>📊</span>

                        Dashboard

                    </Link>


                    <Link
                        to="/admin/subjects"
                        className="admin-nav-link"
                    >

                        <span>📚</span>

                        Subjects

                    </Link>


                    <Link
                        to="/admin/resources"
                        className="admin-nav-link"
                    >

                        <span>📁</span>

                        Resources

                    </Link>

                </nav>


                <div className="admin-sidebar-bottom">

                    <Link
                        to="/"
                        className="admin-nav-link"
                    >

                        <span>🏠</span>

                        View Website

                    </Link>


                    <button
                        className="admin-logout"
                        onClick={handleLogout}
                    >

                        <span>🚪</span>

                        Logout

                    </button>

                </div>

            </aside>


            {/* =========================
                MAIN CONTENT
            ========================= */}

            <main className="admin-main">


                {/* =========================
                    HEADER
                ========================= */}

                <header className="admin-header">

                    <div>

                        <h1>
                            Dashboard
                        </h1>

                        <p>
                            Welcome back, Admin. Here's what's
                            happening with your portal.
                        </p>

                    </div>


                    <div className="admin-profile">

                        <div className="admin-avatar">
                            A
                        </div>

                        <div>

                            <strong>
                                Administrator
                            </strong>

                            <span>
                                Admin
                            </span>

                        </div>

                    </div>

                </header>


                {/* =========================
                    STATISTICS
                ========================= */}

                <section className="admin-stats">


                    {/* TOTAL SUBJECTS */}

                    <div className="stat-card">

                        <div className="stat-icon blue">
                            📚
                        </div>

                        <div>

                            <span>
                                Total Subjects
                            </span>

                            <h2>
                                {loading ? "..." : subjects.length}
                            </h2>

                            <small>
                                Available in portal
                            </small>

                        </div>

                    </div>


                    {/* TOTAL RESOURCES */}

                    <div className="stat-card">

                        <div className="stat-icon purple">
                            📁
                        </div>

                        <div>

                            <span>
                                Total Resources
                            </span>

                            <h2>
                                {loading ? "..." : resources.length}
                            </h2>

                            <small>
                                Study materials available
                            </small>

                        </div>

                    </div>


                </section>


                {/* =========================
                    QUICK ACTIONS
                ========================= */}

                <section className="admin-section">

                    <div className="section-heading">

                        <div>

                            <h2>
                                Quick Actions
                            </h2>

                            <p>
                                Manage your portal quickly
                            </p>

                        </div>

                    </div>


                    <div className="quick-actions">


                        {/* ADD SUBJECT */}

                        <Link
                            to="/admin/subjects/add"
                            className="quick-action"
                        >

                            <div className="quick-icon blue">
                                ➕
                            </div>

                            <div>

                                <strong>
                                    Add Subject
                                </strong>

                                <span>
                                    Create a new MCA subject
                                </span>

                            </div>

                            <b>
                                →
                            </b>

                        </Link>


                        {/* ADD RESOURCE */}

                        <Link
                            to="/admin/resources/add"
                            className="quick-action"
                        >

                            <div className="quick-icon purple">
                                📤
                            </div>

                            <div>

                                <strong>
                                    Add Resource
                                </strong>

                                <span>
                                    Upload study material
                                </span>

                            </div>

                            <b>
                                →
                            </b>

                        </Link>

                    </div>

                </section>


                {/* =========================
                    RECENT RESOURCES
                ========================= */}

                <section className="admin-section">

                    <div className="section-heading">

                        <div>

                            <h2>
                                Recent Resources
                            </h2>

                            <p>
                                Recently added study material
                            </p>

                        </div>


                        <Link
                            to="/admin/resources"
                            className="view-all"
                        >
                            View All →
                        </Link>

                    </div>


                    <div className="resource-table">


                        {/* TABLE HEADER */}

                        <div className="table-header">

                            <span>
                                Resource
                            </span>

                            <span>
                                Subject
                            </span>

                            <span>
                                Type
                            </span>

                            <span>
                                Status
                            </span>

                        </div>


                        {/* LOADING */}

                        {loading && (

                            <div className="table-row">

                                <div className="resource-name">

                                    <div className="file-icon">
                                        ⏳
                                    </div>

                                    <div>

                                        <strong>
                                            Loading resources...
                                        </strong>

                                        <small>
                                            Please wait
                                        </small>

                                    </div>

                                </div>

                            </div>

                        )}


                        {/* RESOURCES */}

                        {!loading &&
                            recentResources.map((resource) => (

                                <div
                                    className="table-row"
                                    key={resource._id}
                                >


                                    {/* RESOURCE */}

                                    <div className="resource-name">

                                        <div className="file-icon">
                                            📄
                                        </div>

                                        <div>

                                            <strong>
                                                {resource.title}
                                            </strong>

                                            <small>
                                                Recently added
                                            </small>

                                        </div>

                                    </div>


                                    {/* SUBJECT */}

                                    <span>

                                        {resource.subject?.name ||
                                            "Unknown Subject"}

                                    </span>


                                    {/* TYPE */}

                                    <span className="resource-type">

                                        {resource.type}

                                    </span>


                                    {/* STATUS */}

                                    <span className="status published">

                                        Published

                                    </span>

                                </div>

                            ))}


                        {/* NO RESOURCES */}

                        {!loading &&
                            recentResources.length === 0 && (

                                <div className="table-row">

                                    <div className="resource-name">

                                        <div className="file-icon">
                                            📂
                                        </div>

                                        <div>

                                            <strong>
                                                No resources yet
                                            </strong>

                                            <small>
                                                Add your first resource
                                            </small>

                                        </div>

                                    </div>

                                </div>

                            )}

                    </div>

                </section>


            </main>

        </div>

    );

}

export default AdminDashboard;