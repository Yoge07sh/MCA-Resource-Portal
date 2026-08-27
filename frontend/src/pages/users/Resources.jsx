import { Link, useSearchParams } from "react-router-dom";
import {useState} from 'react'
import "../pagesCss/Resources.css";

function Resources() {

    const [searchParams] = useSearchParams();

    const initialSubject = searchParams.get("subject") || "All";
    const initialSemester = searchParams.get("semester") || "All";

    const [searchTerm, setSearchTerm] = useState("");
    const [selectedSemester, setSelectedSemester] =
        useState(initialSemester);

    const [selectedSubject, setSelectedSubject] =
        useState(initialSubject);

    const resources = [
        {
            id: 1,
            title: "Computer Fundamentals Notes",
            subject: "Computer Fundamentals",
            semester: 1,
            type: "Notes",
            description:
                "Complete unit-wise notes covering computer fundamentals and basic concepts.",
            icon: "📘"
        },
        {
            id: 2,
            title: "Programming in C Notes",
            subject: "Programming in C",
            semester: 1,
            type: "Notes",
            description:
                "Important C programming concepts, examples, functions, arrays and pointers.",
            icon: "💻"
        },
        {
            id: 3,
            title: "Mathematical Foundations Question Paper",
            subject: "Mathematical Foundations",
            semester: 1,
            type: "Previous Paper",
            description:
                "Previous year examination paper for Mathematical Foundations.",
            icon: "📄"
        },
        {
            id: 4,
            title: "DBMS Complete Notes",
            subject: "Database Management Systems",
            semester: 2,
            type: "Notes",
            description:
                "Database concepts, SQL queries, normalization and transaction management.",
            icon: "🗄️"
        },
        {
            id: 5,
            title: "Data Structures Practical Programs",
            subject: "Data Structures",
            semester: 2,
            type: "Practical",
            description:
                "Important practical programs covering stacks, queues, linked lists and trees.",
            icon: "💻"
        },
        {
            id: 6,
            title: "OOP Previous Year Paper",
            subject: "Object Oriented Programming",
            semester: 2,
            type: "Previous Paper",
            description:
                "Previous year question paper for Object Oriented Programming.",
            icon: "📄"
        },
        {
            id: 7,
            title: "Operating Systems Study Material",
            subject: "Operating Systems",
            semester: 3,
            type: "Study Material",
            description:
                "Processes, scheduling, memory management and file system study material.",
            icon: "📚"
        },
        {
            id: 8,
            title: "Computer Networks Notes",
            subject: "Computer Networks",
            semester: 3,
            type: "Notes",
            description:
                "Important networking concepts, protocols, TCP/IP and network security.",
            icon: "🌐"
        },
        {
            id: 9,
            title: "Web Technologies Practical",
            subject: "Web Technologies",
            semester: 3,
            type: "Practical",
            description:
                "HTML, CSS and JavaScript practical programs for MCA students.",
            icon: "🌍"
        },
        {
            id: 10,
            title: "Software Engineering Notes",
            subject: "Software Engineering",
            semester: 4,
            type: "Notes",
            description:
                "SDLC models, software requirements, testing and project management.",
            icon: "🛠️"
        },
        {
            id: 11,
            title: "Artificial Intelligence Notes",
            subject: "Artificial Intelligence",
            semester: 4,
            type: "Study Material",
            description:
                "AI concepts, search algorithms, knowledge representation and reasoning.",
            icon: "🤖"
        },
        {
            id: 12,
            title: "Cloud Computing Previous Paper",
            subject: "Cloud Computing",
            semester: 4,
            type: "Previous Paper",
            description:
                "Previous year question paper for Cloud Computing.",
            icon: "☁️"
        }
    ];


    /* =========================================
       FILTER RESOURCES
       ========================================= */

    const filteredResources = resources.filter((resource) => {

        const semesterMatch =
            selectedSemester === "All" ||
            resource.subject?.semester === Number(selectedSemester);

        const subjectMatch =
            selectedSubject === "All" ||
            resource.subject?.name === selectedSubject;

        const searchMatch =
            resource.title
                ?.toLowerCase()
                .includes(searchTerm.toLowerCase()) ||

            resource.subject?.name
                ?.toLowerCase()
                .includes(searchTerm.toLowerCase()) ||

            resource.type
                ?.toLowerCase()
                .includes(searchTerm.toLowerCase());

        return semesterMatch && subjectMatch && searchMatch;
    });

    /* =========================================
       SUBJECT LIST
       ========================================= */

    const subjects = [
        "Computer Fundamentals",
        "Programming in C",
        "Mathematical Foundations",
        "Database Management Systems",
        "Data Structures",
        "Object Oriented Programming",
        "Operating Systems",
        "Computer Networks",
        "Web Technologies",
        "Software Engineering",
        "Artificial Intelligence",
        "Cloud Computing"
    ];


    return (
        <div className="resources-page">

            {/* =========================================
                HEADER
            ========================================= */}

            <section className="resources-header">

                <div className="resources-header-content">

                    <div className="page-badge">
                        📚 MCA Study Resources
                    </div>

                    <h1>
                        MCA <span>Resources</span>
                    </h1>

                    <p>
                        Access notes, previous year papers,
                        practical programs and study material
                        organized for every semester.
                    </p>

                </div>

            </section>


            {/* =========================================
                MAIN
            ========================================= */}

            <main className="resources-container">

                {/* Search */}

                <div className="resources-search">

                    <span>🔍</span>

                    <input
                        type="text"
                        placeholder="Search notes, papers, practicals..."
                        value={searchTerm}
                        onChange={(e) =>
                            setSearchTerm(e.target.value)
                        }
                    />

                    {searchTerm && (
                        <button
                            className="clear-resource-search"
                            onClick={() => setSearchTerm("")}
                        >
                            ×
                        </button>
                    )}

                </div>


                {/* =========================================
                    FILTERS
                ========================================= */}

                <div className="resource-filters">

                    {/* Semester */}

                    <div className="filter-group">

                        <label>
                            Semester
                        </label>

                        <select
                            value={selectedSemester}
                            onChange={(e) =>
                                setSelectedSemester(e.target.value)
                            }
                        >
                            <option value="All">
                                All Semesters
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


                    {/* Subject */}

                    <div className="filter-group">

                        <label>
                            Subject
                        </label>

                        <select
                            value={selectedSubject}
                            onChange={(e) =>
                                setSelectedSubject(e.target.value)
                            }
                        >

                            <option value="All">
                                All Subjects
                            </option>

                            {subjects.map((subject) => (
                                <option
                                    key={subject}
                                    value={subject}
                                >
                                    {subject}
                                </option>
                            ))}

                        </select>

                    </div>


                    {/* Reset */}

                    <button
                        className="reset-resource-btn"
                        onClick={() => {
                            setSearchTerm("");
                            setSelectedSemester("All");
                            setSelectedSubject("All");
                        }}
                    >
                        Reset Filters
                    </button>

                </div>


                {/* =========================================
                    RESOURCE HEADER
                ========================================= */}

                <div className="resources-results-header">

                    <div>

                        <h2>
                            Available Resources
                        </h2>

                        <p>
                            {filteredResources.length} resource
                            {filteredResources.length !== 1
                                ? "s"
                                : ""} found
                        </p>

                    </div>

                </div>


                {/* =========================================
                    RESOURCE CARDS
                ========================================= */}

                {filteredResources.length > 0 ? (

                    <div className="resources-grid">

                        {filteredResources.map((resource) => (

                            <div
                                className="resource-card"
                                key={resource.id}
                            >

                                <div className="resource-card-top">

                                    <div className="resource-icon">
                                        {resource.icon}
                                    </div>

                                    <span className={
                                        `resource-type ${resource.type
                                            .toLowerCase()
                                            .replace(" ", "-")}`
                                    }>
                                        {resource.type}
                                    </span>

                                </div>


                                <div className="resource-info">

                                    <span className="resource-semester">
                                        Semester {resource.semester}
                                    </span>

                                    <h3>
                                        {resource.title}
                                    </h3>

                                    <p className="resource-subject">
                                        {resource.subject}
                                    </p>

                                    <p className="resource-description">
                                        {resource.description}
                                    </p>

                                </div>


                                <div className="resource-card-footer">

                                    <Link
                                        to={`/resources/${resource.id}`}
                                        className="view-resource-btn"
                                    >
                                        View Resource
                                        <span>→</span>
                                    </Link>

                                </div>

                            </div>

                        ))}

                    </div>

                ) : (

                    /* =========================================
                       NO RESULTS
                    ========================================= */

                    <div className="no-resources">

                        <div className="no-resources-icon">
                            📂
                        </div>

                        <h3>
                            No resources found
                        </h3>

                        <p>
                            We couldn't find any resources
                            matching your search or filters.
                        </p>

                        <button
                            onClick={() => {
                                setSearchTerm("");
                                setSelectedSemester("All");
                                setSelectedSubject("All");
                            }}
                        >
                            Show All Resources
                        </button>

                    </div>

                )}

            </main>


            {/* =========================================
                CTA
            ========================================= */}

            <section className="resources-cta">

                <div className="resources-cta-content">

                    <div className="resources-cta-icon">
                        🎓
                    </div>

                    <h2>
                        Can't Find What You Need?
                    </h2>

                    <p>
                        Browse subjects and explore the
                        available resources semester-wise.
                    </p>

                    <Link
                        to="/subjects"
                        className="resources-cta-btn"
                    >
                        Explore Subjects →
                    </Link>

                </div>

            </section>

        </div>
    );
}

export default Resources;