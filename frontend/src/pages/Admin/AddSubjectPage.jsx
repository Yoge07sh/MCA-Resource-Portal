import { Link, useNavigate } from "react-router-dom";
import "../pagesCss/AddSubjectpage.css";
import { useState } from "react";
import axios from "axios";

function AddSubjectpage() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        code: "",
        semester: "",
        description: ""
    });

    const [loading, setLoading] = useState(false);

    // =========================
    // HANDLE INPUT CHANGE
    // =========================

    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    // =========================
    // HANDLE FORM SUBMIT
    // =========================

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (
            !formData.name ||
            !formData.code ||
            !formData.semester ||
            !formData.description
        ) {
            alert("Please fill all the fields");
            return;
        }

        try {

            setLoading(true);

            const response = await axios({
                url: "http://localhost:3000/api/subjects",
                method: "post",
                data: formData,
                withCredentials: true

            });

            console.log("Subject created:", response.data);

            alert("Subject added successfully!");

            navigate("/subjects");

        } catch (err) {

            console.error("Add subject error:", err);

            alert(
                err.response?.data?.message ||
                "Failed to add subject. Please try again."
            );

        } finally {

            setLoading(false);

        }
    };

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
                        <span>Admin Panel</span>
                    </div>

                </div>

                <nav className="admin-navigation">

                    <Link
                        to="/admin"
                        className="admin-nav-link"
                    >
                        <span>📊</span>
                        Dashboard
                    </Link>

                    <Link
                        to="/admin/subjects"
                        className="admin-nav-link active"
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

                    {/* TODO:
                        Add your logout function here
                    */}

                    <button className="admin-logout">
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
                            Add New Subject
                        </h1>

                        <p>
                            Create a new MCA subject for your portal.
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
                    FORM SECTION
                ========================= */}

                <section className="admin-section add-subject-section">

                    <div className="section-heading">

                        <div>

                            <h2>
                                Subject Information
                            </h2>

                            <p>
                                Enter the details of the new subject.
                            </p>

                        </div>

                    </div>


                    {/* =========================
                        SUBJECT FORM
                    ========================= */}

                    <form
                        className="subject-form"
                        onSubmit={handleSubmit}
                    >

                        {/* =========================
                            SUBJECT NAME
                        ========================= */}

                        <div className="form-group full-width">

                            <label htmlFor="name">
                                Subject Name
                            </label>

                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter subject name"
                            />

                        </div>


                        {/* =========================
                            CODE + SEMESTER
                        ========================= */}

                        <div className="form-row">

                            {/* SUBJECT CODE */}

                            <div className="form-group">

                                <label htmlFor="code">
                                    Subject Code
                                </label>

                                <input
                                    type="text"
                                    id="code"
                                    name="code"
                                    value={formData.code}
                                    onChange={handleChange}
                                    placeholder="e.g. MCA101"
                                />

                            </div>


                            {/* SEMESTER */}

                            <div className="form-group">

                                <label htmlFor="semester">
                                    Semester
                                </label>

                                <select
                                    id="semester"
                                    name="semester"
                                    value={formData.semester}
                                    onChange={handleChange}
                                >

                                    <option value="" disabled>
                                        Select Semester
                                    </option>

                                    <option value="1">
                                        Semester 1
                                    </option>

                                    <option value="2">
                                        Semester 2
                                    </option>

                                    <option value="3">
                                        Semester 3
                                    </option>

                                    <option value="4">
                                        Semester 4
                                    </option>

                                </select>

                            </div>

                        </div>


                        {/* =========================
                            DESCRIPTION
                        ========================= */}

                        <div className="form-group full-width">

                            <label htmlFor="description">
                                Description
                            </label>

                            <textarea
                                id="description"
                                name="description"
                                rows="5"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Enter subject description"
                            />

                        </div>


                        {/* =========================
                            BUTTONS
                        ========================= */}

                        <div className="form-actions">

                            <Link
                                to="/admin/subjects"
                                className="cancel-btn"
                            >
                                Cancel
                            </Link>

                            <button
                                type="submit"
                                className="add-subject-btn"
                                disabled={loading}
                            >

                                {loading
                                    ? "Adding Subject..."
                                    : "➕ Add Subject"
                                }

                            </button>

                        </div>

                    </form>

                </section>

            </main>

        </div>
    );
}

export default AddSubjectpage;