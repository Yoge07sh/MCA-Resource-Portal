import { Link } from "react-router-dom";
import {useState} from 'react'
import "./pagesCss/Subjects.css";

function Subjects() {

    const [selectedSemester, setSelectedSemester] = useState("All");
    const [searchTerm, setSearchTerm] = useState("");

    const subjects = [
        {
            id: 1,
            name: "Computer Fundamentals",
            code: "MCA101",
            semester: 1,
            description: "Fundamentals of computers, hardware, software and operating systems.",
            icon: "💻"
        },
        {
            id: 2,
            name: "Programming in C",
            code: "MCA102",
            semester: 1,
            description: "Learn programming concepts, algorithms, functions, arrays and pointers.",
            icon: "👨‍💻"
        },
        {
            id: 3,
            name: "Mathematical Foundations",
            code: "MCA103",
            semester: 1,
            description: "Discrete mathematics, logic, sets, relations and mathematical concepts.",
            icon: "🧮"
        },
        {
            id: 4,
            name: "Database Management Systems",
            code: "MCA201",
            semester: 2,
            description: "Database concepts, SQL, normalization, transactions and database design.",
            icon: "🗄️"
        },
        {
            id: 5,
            name: "Data Structures",
            code: "MCA202",
            semester: 2,
            description: "Arrays, linked lists, stacks, queues, trees, graphs and algorithms.",
            icon: "🌳"
        },
        {
            id: 6,
            name: "Object Oriented Programming",
            code: "MCA203",
            semester: 2,
            description: "Classes, objects, inheritance, polymorphism and OOP concepts.",
            icon: "🧩"
        },
        {
            id: 7,
            name: "Operating Systems",
            code: "MCA301",
            semester: 3,
            description: "Processes, memory management, scheduling, file systems and OS concepts.",
            icon: "⚙️"
        },
        {
            id: 8,
            name: "Computer Networks",
            code: "MCA302",
            semester: 3,
            description: "Networking fundamentals, protocols, TCP/IP and network security.",
            icon: "🌐"
        },
        {
            id: 9,
            name: "Web Technologies",
            code: "MCA303",
            semester: 3,
            description: "HTML, CSS, JavaScript and modern web development concepts.",
            icon: "🌍"
        },
        {
            id: 10,
            name: "Software Engineering",
            code: "MCA401",
            semester: 4,
            description: "Software development life cycle, models, testing and project management.",
            icon: "🛠️"
        },
        {
            id: 11,
            name: "Artificial Intelligence",
            code: "MCA402",
            semester: 4,
            description: "Introduction to AI, search algorithms, knowledge representation and reasoning.",
            icon: "🤖"
        },
        {
            id: 12,
            name: "Cloud Computing",
            code: "MCA403",
            semester: 4,
            description: "Cloud architecture, virtualization, services and cloud deployment.",
            icon: "☁️"
        }
    ];

    const filteredSubjects = subjects.filter((subject) => {

        const semesterMatch =
            selectedSemester === "All" ||
            subject.semester === Number(selectedSemester);

        const searchMatch =
            subject.name
                .toLowerCase()
                .includes(searchTerm.toLowerCase()) ||
            subject.code
                .toLowerCase()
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

                {/* Search */}

                <div className="subjects-search">

                    <span>🔍</span>

                    <input
                        type="text"
                        placeholder="Search subject by name or code..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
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


                {/* Semester Filter */}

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
                        onClick={() => setSelectedSemester("All")}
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


                {/* Results Header */}

                <div className="subjects-results-header">

                    <div>
                        <h2>
                            {selectedSemester === "All"
                                ? "All Subjects"
                                : `Semester ${selectedSemester} Subjects`
                            }
                        </h2>

                        <p>
                            {filteredSubjects.length} subject
                            {filteredSubjects.length !== 1 ? "s" : ""} found
                        </p>
                    </div>

                </div>


                {/* Subject Cards */}

                {filteredSubjects.length > 0 ? (

                    <div className="subjects-grid">

                        {filteredSubjects.map((subject) => (

                            <div
                                className="subject-card"
                                key={subject.id}
                            >

                                <div className="subject-card-top">

                                    <div className="subject-icon">
                                        {subject.icon}
                                    </div>

                                    <span className="subject-semester">
                                        Semester {subject.semester}
                                    </span>

                                </div>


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


                                <div className="subject-card-footer">

                                    <Link
                                        to={`/resources?subject=${encodeURIComponent(subject.name)}`}
                                        className="subject-resources-btn"
                                    >
                                        View Resources →
                                    </Link>

                                </div>

                            </div>

                        ))}

                    </div>

                ) : (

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