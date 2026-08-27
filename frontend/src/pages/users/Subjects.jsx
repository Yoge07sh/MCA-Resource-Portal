import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

import "../pagesCss/Subjects.css";

function Subjects() {

    const [selectedSemester, setSelectedSemester] = useState("All");
    const [searchTerm, setSearchTerm] = useState("");

    // =========================================
    // DYNAMIC SUBJECTS
    // =========================================

    const [subjects, setSubjects] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");


    // =========================================
    // FETCH SUBJECTS FROM BACKEND
    // =========================================

    useEffect(() => {

        const fetchSubjects = async () => {

            try {

                setLoading(true);
                setError("");

                const response = await axios.get(
                    "http://localhost:3000/api/subjects"
                );

                console.log("Subjects API response:", response.data);

                setSubjects(
                    response.data.subjects || []
                );

            } catch (err) {

                console.error("Failed to fetch subjects:", err);

                setError(
                    err.response?.data?.message ||
                    "Failed to load subjects."
                );

            } finally {

                setLoading(false);

            }

        };

        fetchSubjects();

    }, []);


    // =========================================
    // FILTER SUBJECTS
    // =========================================

    const filteredSubjects = subjects.filter((subject) => {

        const semesterMatch =
            selectedSemester === "All" ||
            Number(subject.semester) === Number(selectedSemester);


        const searchMatch =
            subject.name
                ?.toLowerCase()
                .includes(searchTerm.toLowerCase()) ||

            subject.code
                ?.toLowerCase()
                .includes(searchTerm.toLowerCase());


        return semesterMatch && searchMatch;

    });


    return (

        <div className="subjects-page">


            {/* ================= PAGE HEADER ================= */}

            <section className="subjects-header">

                <div className="subjects-header-content">

                    <div className="page-badge">
                        📚 MCA Academics
                    </div>

                    <h1>
                        Explore Your <span>Subjects</span>
                    </h1>

                    <p>
                        Find MCA subjects organized semester-wise and
                        access the resources you need for your studies.
                    </p>

                </div>

            </section>


            {/* ================= SUBJECT CONTENT ================= */}

            <main className="subjects-container">


                {/* ================= SEARCH ================= */}

                <div className="subjects-search">

                    <span>🔍</span>

                    <input
                        type="text"
                        placeholder="Search subject by name or code..."
                        value={searchTerm}
                        onChange={(e) =>
                            setSearchTerm(e.target.value)
                        }
                    />

                    {searchTerm && (

                        <button
                            className="clear-search"
                            onClick={() => setSearchTerm("")}
                        >
                            ×
                        </button>

                    )}

                </div>


                {/* ================= SEMESTER FILTER ================= */}

                <div className="semester-filter">

                    <span className="filter-label">
                        Semester:
                    </span>


                    <button
                        className={
                            selectedSemester === "All"
                                ? "semester-filter-btn active"
                                : "semester-filter-btn"
                        }
                        onClick={() =>
                            setSelectedSemester("All")
                        }
                    >
                        All
                    </button>


                    {[1, 2, 3, 4].map((semester) => (

                        <button
                            key={semester}
                            className={
                                selectedSemester === String(semester)
                                    ? "semester-filter-btn active"
                                    : "semester-filter-btn"
                            }
                            onClick={() =>
                                setSelectedSemester(String(semester))
                            }
                        >
                            Semester {semester}
                        </button>

                    ))}

                </div>


                {/* ================= RESULTS HEADER ================= */}

                <div className="subjects-results-header">

                    <div>

                        <h2>

                            {selectedSemester === "All"
                                ? "All Subjects"
                                : `Semester ${selectedSemester} Subjects`
                            }

                        </h2>

                        <p>

                            {loading
                                ? "Loading subjects..."
                                : `${filteredSubjects.length} subject${filteredSubjects.length !== 1 ? "s" : ""} found`
                            }

                        </p>

                    </div>

                </div>


                {/* ================= LOADING ================= */}

                {loading && (

                    <div className="no-subjects">

                        <div className="no-subjects-icon">
                            ⏳
                        </div>

                        <h3>
                            Loading Subjects...
                        </h3>

                        <p>
                            Please wait while we load the subjects.
                        </p>

                    </div>

                )}


                {/* ================= ERROR ================= */}

                {!loading && error && (

                    <div className="no-subjects">

                        <div className="no-subjects-icon">
                            ⚠️
                        </div>

                        <h3>
                            Failed to Load Subjects
                        </h3>

                        <p>
                            {error}
                        </p>

                        <button
                            onClick={() =>
                                window.location.reload()
                            }
                        >
                            Try Again
                        </button>

                    </div>

                )}


                {/* ================= SUBJECT CARDS ================= */}

                {!loading && !error && filteredSubjects.length > 0 && (

                    <div className="subjects-grid">

                        {filteredSubjects.map((subject) => (

                            <div
                                className="subject-card"
                                key={subject._id}
                            >


                                {/* ================= CARD TOP ================= */}

                                <div className="subject-card-top">

                                    <div className="subject-icon">

                                        {/* 
                                            If your Subject model has an
                                            icon field, this will display it.

                                            Otherwise 📚 will be used.
                                        */}

                                        {subject.icon || "📚"}

                                    </div>

                                    <span className="subject-semester">

                                        Semester {subject.semester}

                                    </span>

                                </div>


                                {/* ================= SUBJECT INFO ================= */}

                                <div className="subject-info">

                                    <span className="subject-code">

                                        {subject.code}

                                    </span>

                                    <h3>
                                        {subject.name}
                                    </h3>

                                    <p>
                                        {subject.description}
                                    </p>

                                </div>


                                {/* ================= CARD FOOTER ================= */}

                                <div className="subject-card-footer">

                                    <Link
                                        to={`/resources?subject=${encodeURIComponent(
                                            subject.name
                                        )}`}
                                        className="subject-resources-btn"
                                    >
                                        View Resources →
                                    </Link>

                                </div>


                            </div>

                        ))}

                    </div>

                )}


                {/* ================= NO SUBJECTS ================= */}

                {!loading &&
                    !error &&
                    filteredSubjects.length === 0 && (

                        <div className="no-subjects">

                            <div className="no-subjects-icon">
                                🔍
                            </div>

                            <h3>
                                No subjects found
                            </h3>

                            <p>
                                Try searching with a different subject name
                                or select another semester.
                            </p>

                            <button
                                onClick={() => {

                                    setSearchTerm("");
                                    setSelectedSemester("All");

                                }}
                            >
                                Reset Filters
                            </button>

                        </div>

                    )}


            </main>


            {/* ================= CTA ================= */}

            <section className="subjects-cta">

                <div className="subjects-cta-content">

                    <div className="cta-icon">
                        🎓
                    </div>

                    <h2>
                        Looking for Study Resources?
                    </h2>

                    <p>
                        Explore notes, previous year papers,
                        practical programs and other MCA resources.
                    </p>

                    <Link
                        to="/resources"
                        className="subjects-cta-btn"
                    >
                        Browse Resources →
                    </Link>

                </div>

            </section>


        </div>

    );

}

export default Subjects;